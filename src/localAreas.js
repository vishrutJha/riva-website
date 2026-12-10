export const localAreas = ['Hennur', 'HBR Layout', 'Kalyan Nagar', 'Thanisandra'];
export const localAreaSchema = localAreas.map(name=>({'@type':'Place',name:`${name}, Bengaluru`}));
export const localAreaKeywords = topic => localAreas.map(area=>`${topic} ${area==='Hennur'?'in':'near'} ${area}`);
