import Link from "next/link";
import TreatmentVideoLink from "./TreatmentVideoLink.jsx";
import { APPOINTMENT_URL } from "./SiteChrome.jsx";

export function FractionalCo2Explainer() {
  return (
    <section className="treatment-detail-section fractional-co2-mechanism" id="how-fractional-co2-works" aria-labelledby="fractional-co2-heading">
      <div className="site-chrome-shell treatment-detail-split">
        <div>
          <h2 id="fractional-co2-heading">Why does fractional CO₂ laser treat the skin in tiny dots?</h2>
          <figure className="fractional-co2-explainer">
            <video controls playsInline muted preload="metadata" poster="/fractional-co2-laser-resurfacing/fractional-co2-zones-poster.png" width="1080" height="1080" aria-describedby="fractional-co2-video-caption fractional-co2-video-description">
              <source src="/fractional-co2-laser-resurfacing/fractional-co2-zones.mp4" type="video/mp4"/>
              Your browser does not support embedded video. Read the explanation alongside it.
            </video>
            <figcaption id="fractional-co2-video-caption">Why tiny dots instead of one big laser pass? A 40-second explanation, including an illustrative comparison of acne scar texture before and after healing. Individual results vary; the illustration is not a patient photograph.</figcaption>
            <TreatmentVideoLink slug="fractional-co2-laser-resurfacing"/>
          </figure>
          <a className="riva-button riva-button-primary fractional-co2-cta" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a dermatologist consultation at Riva, Hennur</a>
        </div>
        <div>
          <p className="treatment-detail-large">Fractional CO₂ creates a pattern of tiny treatment zones rather than resurfacing the entire surface continuously. It removes microscopic columns of tissue, with a surrounding area of heat effect. Skin between the columns supports repair. Over time, collagen remodelling can soften selected depressed acne scars and uneven texture. It is not an eraser for every scar or pore.</p>
          <div id="fractional-co2-video-description">
            <h3>Three stages of the response</h3>
            <ul>
              <li><strong>Treatment zones:</strong> the dermatologist selects the treatment pattern and intensity for the area and concern.</li>
              <li><strong>Surface repair:</strong> redness, swelling and small crusts may be part of healing. The appearance during recovery is not the final result.</li>
              <li><strong>Remodelling:</strong> collagen changes continue after surface healing. The illustrated before/after shows partial softening of scar edges, with residual scars and pores. Results vary and some scars need a different approach.</li>
            </ul>
          </div>
          <p>Compare our <Link href="/treatments/acne-scar-treatment">acne-scar guide</Link> and <Link href="/treatments/mnrf">MNRF</Link> to understand why treatment may be staged.</p>
          <p className="fractional-co2-evidence">Sources: <a href="https://pubmed.ncbi.nlm.nih.gov/17311274/" target="_blank" rel="noreferrer">Human-skin histology study</a>; <a href="https://www.aad.org/public/diseases/acne/derm-treat/scars/treatment" target="_blank" rel="noreferrer">AAD, acne-scar treatment</a>.</p>
        </div>
      </div>
    </section>
  );
}

export function FractionalCo2HealingAndPigment() {
  return (
    <section className="treatment-detail-section fractional-co2-healing" id="fractional-co2-healing-and-pigment">
      <div className="site-chrome-shell treatment-detail-split">
        <div>
          <h2>Why the right plan matters more than a stronger laser</h2>
          <p>In pigment-prone skin, inflammation after resurfacing can sometimes leave darker marks. Lightening, prolonged redness, infection, scarring and burns are also possible. Treatment selection depends on the scars, recent tanning, previous pigmentation or abnormal scarring, health and recovery needs.</p>
        </div>
        <div>
          <h3>What Dr Priyanka considers during a consultation at Riva</h3>
          <ul>
            <li><strong>Texture or pigment?</strong> An indentation differs from a flat dark mark, which may need a different approach.</li>
            <li><strong>Scar architecture:</strong> broad shallow irregularities, tethered rolling scars and deep narrow pits may need different or staged procedures.</li>
            <li><strong>Healing history and practical recovery:</strong> discuss previous pigment changes, cold sores, medicines, recent tanning, upcoming events and the recovery instructions. Do not stop medicines independently.</li>
            <li><strong>Progress and reassessment:</strong> after healing, compare the same areas under consistent lighting and discuss whether another session, another approach or no further procedure makes sense.</li>
          </ul>
          <p>Dr Priyanka K, Riva’s founder and dermatologist, has MBBS, MD DVL, DNB Dermatology and MRCP SCE Dermatology qualifications. Read more about her <Link href="/dermatologist-in-bangalore">training and clinical experience</Link>. The consultation starts with your skin and concerns rather than a mandatory package or assumed number of sessions.</p>
          <p>Contact the clinic promptly for worsening pain, spreading redness, discharge, unexpected blistering or delayed healing. Do not wait for the next scheduled session.</p>
          <p className="fractional-co2-evidence">Sources: <a href="https://pubmed.ncbi.nlm.nih.gov/20633798/" target="_blank" rel="noreferrer">Small clinical trial in Asian skin</a>; <a href="https://www.aad.org/public/diseases/a-z/skin-conditions-lasers-treat" target="_blank" rel="noreferrer">AAD, laser care and skin of colour</a>.</p>
        </div>
      </div>
    </section>
  );
}
