export const normalizeSearch = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const popular = ['/treatments/acne-scar-treatment','/treatments/laser-hair-reduction','/treatments/pigmentation-treatment','/treatments/hair-fall-consultation','/contact','/visit'];

export function searchSite(index, query, kind='all') {
  const q=normalizeSearch(query).slice(0,160);
  const words=q.split(' ').filter(Boolean);
  const entries=index.filter(item=>kind==='all'||item.kind===kind);
  if(!q && kind==='video') return entries.slice(0,12);
  if(!q) return entries.filter(item=>popular.includes(item.href)).sort((a,b)=>popular.indexOf(a.href)-popular.indexOf(b.href));
  return entries.map(item=>{
    const title=normalizeSearch(item.title), aliases=(item.keywords||[]).map(normalizeSearch);
    const text=normalizeSearch([item.title,item.description,item.category,...(item.keywords||[])].join(' '));
    if(!words.every(word=>text.includes(word)))return null;
    let score=words.reduce((sum,w)=>sum+(title.includes(w)?20:0)+(aliases.some(a=>a.includes(w))?8:0),0);
    if(title===q)score+=120;else if(title.startsWith(q))score+=70;else if(title.includes(q))score+=50;
    if(aliases.includes(q))score+=65;
    if(item.priorityKeywords?.map(normalizeSearch).includes(q))score+=90;
    return {...item,score};
  }).filter(Boolean).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title)).slice(0,12);
}
