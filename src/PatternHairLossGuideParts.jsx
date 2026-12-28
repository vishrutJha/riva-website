import TreatmentVideoLink from "./TreatmentVideoLink.jsx";
import { APPOINTMENT_URL } from "./SiteChrome.jsx";

export function PatternHairLossExplainer() {
  return (
    <section className="treatment-detail-section pattern-hair-loss-mechanism" id="why-hair-becomes-finer" aria-labelledby="pattern-hair-loss-heading">
      <div className="site-chrome-shell treatment-detail-split">
        <div>
          <h2 id="pattern-hair-loss-heading">Why hair can look thinner even when shedding seems normal</h2>
          <figure className="pattern-hair-loss-explainer">
            <video controls playsInline muted preload="metadata" poster="/pattern-hair-loss-treatment/follicle-miniaturisation-poster.png" width="1080" height="1080" aria-describedby="pattern-hair-loss-video-caption pattern-hair-loss-video-description">
              <source src="/pattern-hair-loss-treatment/follicle-miniaturisation.mp4" type="video/mp4" />
              Your browser does not support embedded video. Read the explanation alongside it.
            </video>
            <figcaption id="pattern-hair-loss-video-caption">Why does my hair look thinner? An illustration of follicle miniaturisation, not a patient result. Pattern hair loss can change the thickness and length of each strand.</figcaption>
              <TreatmentVideoLink slug="pattern-hair-loss-treatment"/>
          </figure>
          <a className="riva-button riva-button-primary pattern-hair-loss-cta" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a hair and scalp consultation at Riva, Hennur</a>
        </div>
        <div>
          <p className="treatment-detail-large">Hair thickness matters as much as the number of hairs. In pattern hair loss, susceptible follicles gradually produce finer, shorter strands over successive growth cycles. In men, androgen sensitivity and inherited factors contribute; in women, the biology is more variable and thinning can occur with normal hormone levels. An area may lose visible coverage even before you notice unusually heavy shedding.</p>
          <p>Under magnification, a dermatologist can compare different hair shaft widths and the distribution of thinner hairs. These findings help distinguish miniaturisation from a temporary shedding episode, although the two can coexist. An assessment can establish what is changing and which remaining follicles may respond to care.</p>
          <p id="pattern-hair-loss-video-description">A schematic compares a thick, long hair with progressively finer and shorter hairs produced by a susceptible follicle over successive growth cycles. Less coverage may be noticed at the part or crown. Magnified scalp examination can reveal differences in strand width. Treatment aims to preserve remaining hair and may improve growth in responsive follicles; no individual result is guaranteed. Riva invites viewers to discuss the cause and appropriate management at its Hennur clinic.</p>
          <p className="pattern-hair-loss-evidence">Sources: <a href="https://dermnetnz.org/topics/trichoscopy-of-generalised-noncicatricial-hair-loss" target="_blank" rel="noreferrer">DermNet, trichoscopy</a>; <a href="https://dermnetnz.org/topics/female-pattern-hair-loss" target="_blank" rel="noreferrer">DermNet, female pattern hair loss</a>; <a href="https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat" target="_blank" rel="noreferrer">AAD, diagnosis and treatment</a>.</p>
        </div>
      </div>
    </section>
  );
}

export function PatternHairLossReview() {
  return (
    <section className="treatment-detail-section pattern-hair-loss-review" id="what-progress-means">
      <div className="site-chrome-shell treatment-detail-split">
        <div><h2>What a meaningful treatment review looks like</h2></div>
        <div>
          <h3>Coverage in consistent photographs</h3>
          <p>Compare the part or crown at the same angle, lighting and similar hair length/style instead of comparing daily shedding counts.</p>
          <h3>Hair shaft thickness and distribution</h3>
          <p>Clinical examination and, when appropriate, trichoscopy can help judge whether miniaturisation is progressing.</p>
          <h3>Treatment experience</h3>
          <p>Review missed applications, irritation or other possible adverse effects, and whether the plan is manageable.</p>
          <p>The aim may be to slow further loss, maintain coverage or achieve some thickening. Stable density is worthwhile even if regrowth is modest. Hair cycle changes take months; the next step depends on diagnosis, response and tolerability rather than the appearance of a single photograph. If an apparently effective plan becomes difficult to continue, discuss alternatives with the dermatologist rather than stopping or increasing treatment yourself.</p>
          <p className="pattern-hair-loss-evidence">Sources: <a href="https://www.aad.org/public/diseases/hair-loss/treatment/male-pattern-hair-loss-treatment" target="_blank" rel="noreferrer">AAD, male pattern hair loss</a>; <a href="https://www.aad.org/public/diseases/hair-loss/types/female-pattern" target="_blank" rel="noreferrer">AAD, female pattern hair loss</a>; <a href="https://dermnetnz.org/topics/trichoscopy-of-generalised-noncicatricial-hair-loss" target="_blank" rel="noreferrer">DermNet, trichoscopy</a>.</p>
        </div>
      </div>
    </section>
  );
}
