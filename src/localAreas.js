export const localAreas = ['Hennur', 'HBR Layout', 'Kalyan Nagar', 'Thanisandra'];
export const localAreaSchema = localAreas.map(name=>({'@type':'Place',name:`${name}, Bengaluru`}));
export const localAreaKeywords = topic => localAreas.map(area=>`${topic} ${area==='Hennur'?'in':'near'} ${area}`);
export const nearbyAreas = [
  {name:'Hennur',slug:'hennur',text:'Our clinic is on Hennur Main Road, next to Hennur Gate. Confirm your appointment before visiting the second-floor clinic.'},
  {name:'HBR Layout',slug:'hbr-layout',text:'The clinic address is in HBR Layout 4th Block, Hennur Gardens. Use the clinic pin to identify the correct building and entrance.'},
  {name:'Kalyan Nagar',slug:'kalyan-nagar',text:'Looking for skin, hair or aesthetic care near Kalyan Nagar? Consultations take place at our Hennur clinic; plan your route before travelling.'},
  {name:'Thanisandra',slug:'thanisandra',text:'Visiting from Thanisandra or Thanisandra Main Road? Book your consultation at Hennur and use directions to the clinic pin. Journey times vary with traffic.'},
];
export function directionsFrom(area) {
  const query = new URLSearchParams({api:'1',destination:'13.031171,77.6353213',travelmode:'driving'});
  if(area!=='Hennur') query.set('origin',`${area}, Bengaluru`);
  return `https://www.google.com/maps/dir/?${query}`;
}
