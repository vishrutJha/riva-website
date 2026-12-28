import TreatmentVideoLink from "./TreatmentVideoLink.jsx";
import { APPOINTMENT_URL } from "./SiteChrome.jsx";

export function HairFallConsultationExplainer() {
  return (
    <section className="treatment-detail-section hair-fall-mechanism" id="hair-fall-consultation-walkthrough" aria-labelledby="hair-fall-explainer-heading">
      <div className="site-chrome-shell treatment-detail-split">
        <div>
          <h2 id="hair-fall-explainer-heading">Hair fall or hair loss?</h2>
          <p>The pattern may offer clues about the cause. Learn what the differences can mean and when to seek a dermatologist’s assessment.</p>
          <figure className="hair-fall-explainer">
            <video controls playsInline muted preload="none" poster="/hair-fall-consultation/hair-loss-types-poster.png" width="1080" height="1080" aria-describedby="hair-fall-video-caption hair-fall-video-description">
              <source src="/hair-fall-consultation/hair-loss-types.mp4" type="video/mp4" />
              Your browser does not support embedded video. Read the explanation alongside it.
            </video>
            <figcaption id="hair-fall-video-caption">Hair fall or hair loss? A 34-second illustrated guide to common hair loss patterns and why scalp assessment matters. Illustrations show possible clues, not confirmed diagnoses.</figcaption>
              <TreatmentVideoLink slug="hair-fall-consultation"/>
          </figure>
          <a className="riva-button riva-button-primary hair-fall-consultation-cta" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a hair and scalp consultation at Riva, Hennur</a>
        </div>
        <div>
          <h3>Why can changes from months ago matter?</h3>
          <p className="treatment-detail-large">Hair shedding does not always begin at the time of a trigger. In telogen effluvium, a temporary shedding condition, hairs may enter a resting phase following an event such as illness or surgery. Increased shedding can become noticeable about two to four months later. Not everyone has an obvious trigger, and a different type of hair loss may occur at the same time.</p>
          <p>Before a consultation, make a rough timeline of when the change began and what happened in the preceding few months. Include illness, major weight change, childbirth, medicines or supplements started or changed, and whether scalp symptoms appeared. Note whether the change is mainly loose hairs, a change in part width, patches or shorter broken strands. These are clues for assessment, not a way to diagnose yourself.</p>
          <h3>What the different patterns can mean</h3>
          <div id="hair-fall-video-description">
            <ul>
              <li><strong>Telogen effluvium:</strong> Diffuse shedding may occur months after an illness, childbirth or weight loss.</li>
              <li><strong>Pattern hair loss:</strong> Gradual thinning, a wider part or a receding hairline.</li>
              <li><strong>Alopecia areata:</strong> Sudden round or oval patches can occur when the immune system affects hair follicles.</li>
              <li><strong>Traction alopecia:</strong> Repeated pulling, for example with tight hairstyles, may cause hair loss.</li>
            </ul>
            <p>These patterns may overlap and appearance alone cannot diagnose the cause. A painful, inflamed or scaly scalp needs prompt assessment; some inflammatory conditions can scar follicles. A dermatologist uses history, scalp examination and selected tests when needed to decide on appropriate care.</p>
          </div>
          <p className="hair-fall-evidence">Sources: <a href="https://dermnetnz.org/topics/telogen-effluvium" target="_blank" rel="noreferrer">DermNet, telogen effluvium</a>; <a href="https://www.aad.org/public/diseases/hair-loss/insider/begin" target="_blank" rel="noreferrer">AAD, hair loss signs and symptoms</a>; <a href="https://www.aad.org/public/diseases/hair-loss/types/alopecia" target="_blank" rel="noreferrer">AAD, alopecia areata</a>; <a href="https://dermnetnz.org/topics/traction-alopecia" target="_blank" rel="noreferrer">DermNet, traction alopecia</a>; <a href="https://dermnetnz.org/topics/hair-shedding" target="_blank" rel="noreferrer">DermNet, hair shedding</a>.</p>
        </div>
      </div>
    </section>
  );
}

export function HairFallConsultationPlan() {
  return (
    <section className="treatment-detail-section hair-fall-consultation-plan" id="hair-fall-consultation-plan">
      <div className="site-chrome-shell treatment-detail-split">
        <div><h2>What should you leave the consultation understanding?</h2></div>
        <div>
          <h3>What the examination suggests</h3>
          <p>The clinician may identify a likely cause, or explain why several possibilities still need to be considered. A closer look at the scalp, hair shafts and other relevant areas can help distinguish these.</p>
          <h3>What changes the next step</h3>
          <p>Ask whether an investigation is likely to clarify the cause, or whether monitoring, treating an identified trigger, medicine or another assessment makes more sense. Some hair-loss conditions need prompt attention, while some temporary shedding improves without a hair-growth procedure.</p>
          <h3>How progress will be judged</h3>
          <p>Agree what to monitor: shedding trend, whether patches spread, scalp discomfort, or changes in density or part width. Photos taken consistently at suitable intervals, if advised, can make follow-up more informative. Some causes need continuing management to preserve hair rather than promise full regrowth.</p>
          <p>This describes a diagnosis-led discussion, not a promise that every patient receives the same tests, procedures or treatment on the first visit.</p>
          <p className="hair-fall-evidence">Sources: <a href="https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat" target="_blank" rel="noreferrer">American Academy of Dermatology, hair loss diagnosis and treatment</a> and <a href="https://dermnetnz.org/topics/diffuse-alopecia" target="_blank" rel="noreferrer">DermNet, diffuse alopecia</a>.</p>
        </div>
      </div>
    </section>
  );
}
