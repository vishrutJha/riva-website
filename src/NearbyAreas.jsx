import Link from 'next/link';
import {nearbyAreas,directionsFrom} from './localAreas.js';

export default function NearbyAreas() {
  return <section className="nearby-areas" id="nearby-areas" aria-labelledby="nearby-areas-title"><div className="site-chrome-shell">
    <div className="nearby-areas-intro"><p className="riva-eyebrow">ONE CLINIC. NEARBY NEIGHBOURHOODS.</p><h2 id="nearby-areas-title">Visiting Riva from your area.</h2><p>Consult Dr Priyanka K for skin, hair, laser and aesthetic concerns at Riva on Hennur Main Road, Bengaluru. If you are looking for care near HBR Layout, Kalyan Nagar or Thanisandra, your appointment will be at this same Hennur clinic.</p></div>
    <div className="nearby-areas-grid">{nearbyAreas.map(area=><article key={area.slug} id={`from-${area.slug}`}><h3>{area.name}</h3><p>{area.text}</p><a href={directionsFrom(area.name)} target="_blank" rel="noreferrer">{area.name==='Hennur'?'Directions to the Hennur clinic':`Directions from ${area.name}`}</a></article>)}</div>
    <div className="nearby-areas-note"><p>Check the route for your own starting point and confirm your appointment before travelling. Sunday is closed. Directions from a neighbourhood begin at the area Google Maps selects; adjust the starting point to your address.</p><Link href="/contact">Ask the clinic about your visit</Link></div>
  </div></section>;
}
