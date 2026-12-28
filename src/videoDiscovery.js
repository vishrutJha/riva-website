import { SITE_ORIGIN } from './siteOrigin.js';
import { SITE_NAME, createPageMetadata } from './pageMetadata.js';
import { VIDEO_HUB_PATH, videoRegistry, videoPath, videoUrl, mediaUrl, videoDuration } from './videoRegistry.js';

export const VIDEO_SITEMAP_URL = SITE_ORIGIN+'/video-sitemap.xml';
export const VIDEO_FEED_URL = SITE_ORIGIN+'/video-feed.xml';
export const videoHubMetadata = createPageMetadata({
  title:'Skin, Hair & Treatment Videos | Riva Clinic Bengaluru',
  description:'Watch short illustrated skin, hair and aesthetic treatment explainers from Riva Skin Clinic, Hennur, Bengaluru.',
  path:VIDEO_HUB_PATH,
});

export function getVideoMetadata(v) {
  const base=createPageMetadata({title:v.title+' | Riva Skin Clinic',description:v.description,path:videoPath(v),type:'video.other',image:v.posterPath,imageAlt:v.title});
  return {
    ...base,
    openGraph:{...base.openGraph,images:[{url:mediaUrl(v.posterPath),width:v.width,height:v.height,alt:v.title}],videos:[{url:mediaUrl(v.contentPath),secureUrl:mediaUrl(v.contentPath),width:v.width,height:v.height,type:'video/mp4'}]},
    twitter:{...base.twitter,images:[mediaUrl(v.posterPath)]},
  };
}

export function getVideoSchema(v) {
  const page=videoUrl(v);
  return {'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':page+'#webpage',url:page,name:v.title,description:v.description,mainEntity:{'@id':page+'#video'},inLanguage:v.language,isPartOf:{'@id':SITE_ORIGIN+'/#website'}},
    {'@type':'VideoObject','@id':page+'#video',name:v.title,description:v.description,thumbnailUrl:[mediaUrl(v.posterPath)],uploadDate:v.firstPublishedAt,duration:videoDuration(v),contentUrl:mediaUrl(v.contentPath),url:page,mainEntityOfPage:{'@id':page+'#webpage'},inLanguage:v.language,creator:{'@type':'Organization',name:SITE_NAME,url:SITE_ORIGIN+'/'},publisher:{'@id':SITE_ORIGIN+'/#clinic'},transcript:v.transcript.join('\n')},
    {'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:SITE_ORIGIN+'/'},
      {'@type':'ListItem',position:2,name:'Video library',item:SITE_ORIGIN+VIDEO_HUB_PATH},
      {'@type':'ListItem',position:3,name:v.title,item:page},
    ]},
  ]};
}

const xmlEscape = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const tag = (name,v) => `<${name}>${xmlEscape(v)}</${name}>`;
export function renderVideoSitemap(entries=videoRegistry) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n'+entries.map(v=>[
    '  <url>',tag('loc',videoUrl(v)),'<video:video>',
    tag('video:thumbnail_loc',mediaUrl(v.posterPath)),tag('video:title',v.title),tag('video:description',v.description),tag('video:content_loc',mediaUrl(v.contentPath)),tag('video:duration',v.durationSeconds),tag('video:publication_date',v.firstPublishedAt),
    '</video:video>','</url>'
  ].join('\n')).join('\n')+'\n</urlset>\n';
}

export function renderVideoFeed(entries=videoRegistry) {
  // RSS publication timestamps are optional. Use DC date to retain the actual
  // release-day precision rather than inventing a clock time for old videos.
  return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom"><channel>\n'+
    [tag('title','Riva Skin Clinic video library'),tag('link',SITE_ORIGIN+VIDEO_HUB_PATH),tag('description','Short patient education videos from Riva Skin, Hair and Aesthetics in Hennur, Bengaluru.'),tag('language','en-IN'),`<atom:link href="${xmlEscape(VIDEO_FEED_URL)}" rel="self" type="application/rss+xml"/>`].join('\n')+'\n'+entries.map(v=>[
      '<item>',tag('title',v.title),tag('link',videoUrl(v)),`<guid isPermaLink="true">${xmlEscape(videoUrl(v))}</guid>`,tag('description',v.description),tag('dc:date',v.firstPublishedAt),
      `<media:content url="${xmlEscape(mediaUrl(v.contentPath))}" type="video/mp4" medium="video" fileSize="${v.byteLength}" duration="${v.durationSeconds}" width="${v.width}" height="${v.height}">`,
      '<media:title type="plain">'+xmlEscape(v.title)+'</media:title>','<media:description type="plain">'+xmlEscape(v.description)+'</media:description>',
      `<media:thumbnail url="${xmlEscape(mediaUrl(v.posterPath))}" width="${v.width}" height="${v.height}"/>`,
      '</media:content>','</item>'
    ].join('\n')).join('\n')+'\n</channel></rss>\n';
}
