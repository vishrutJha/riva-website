import Link from "next/link";
import { hairFallCauses, hairFallSigns, hairFallApproach } from "./hairFallGuideContent.js";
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

export function HairFallRivaApproach() {
  return (
    <section className="treatment-detail-section hair-fall-riva-approach" id="why-riva">
      <div className="site-chrome-shell">
        <div className="hair-fall-approach-surface">
          <div className="hair-fall-approach-intro">
            <div><h2>Why choose Riva for hair loss?</h2><p className="hair-fall-approach-lead">The right treatment starts with the right diagnosis.</p></div>
            <div className="hair-fall-doctor-profile"><img src="/riva-doctor.jpg" alt="Dr Priyanka K, Founder and Chief Dermatologist at Riva" width="980" height="980" loading="lazy"/><div><h3>Dr Priyanka K</h3><p className="hair-fall-doctor-qualifications">MBBS · MD DVL · DNB Dermatology · MRCP SCE Dermatology</p><p>Founder and Chief Dermatologist at Riva since 2023. Dr Priyanka trained at Bangalore Medical College and Research Institute, served as a Senior Resident at Mandya Institute of Medical Sciences, and worked as a Consultant Dermatologist at Oliva Skin and Hair Clinics. Her practice spans clinical hair and scalp care, medical dermatology and procedures.</p><Link href="/dermatologist-in-bangalore" className="hair-fall-doctor-link">Meet Dr Priyanka and view her experience</Link></div></div>
          </div>
          <ol className="hair-fall-approach-steps">
            {hairFallApproach.map((step,index)=><li key={step.title}><span className="hair-fall-step-number" aria-hidden="true">{String(index+1).padStart(2,"0")}</span><h3>{step.title}</h3><p>{step.detail}</p></li>)}
          </ol>
          <div className="hair-fall-approach-action"><p>Your consultation comes first. A plan is selected for your diagnosis, scalp health, stage of loss, preferences and medical history, not a fixed package.</p><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a hair-loss consultation</a></div>
        </div>
      </div>
    </section>
  );
}

export function HairFallSymptomsAndCauses() {
  return <>
    <section className="treatment-detail-section hair-fall-signs" id="hair-loss-signs" aria-labelledby="hair-loss-signs-heading">
      <div className="site-chrome-shell">
        <div className="treatment-detail-heading"><h2 id="hair-loss-signs-heading">Signs of hair loss to look out for</h2><p>Hair loss (alopecia) can involve the scalp, beard, brows or other hair-bearing areas. It can affect people at any age and may appear as shedding, thinning, patches or breakage.</p></div>
        <div className="hair-fall-signs-grid">{hairFallSigns.map(group=><article key={group.title}><h3>{group.title}</h3><ul>{group.points.map(point=><li key={point}>{point}</li>)}</ul></article>)}</div>
        <aside className="hair-fall-prompt"><h3>When should you seek prompt assessment?</h3><p>New or rapidly spreading bald patches, a painful or inflamed scalp, swelling, sores, pus, significant scaling or eyebrow loss should be checked rather than waiting for a hair-growth product to work. Inflammatory and infectious conditions can sometimes cause permanent damage.</p></aside>
        <p className="hair-fall-evidence"><a href="#evidence-sources">Clinical references</a> describe these signs and why assessment is important.</p>
      </div>
    </section>
    <section className="treatment-detail-section hair-fall-causes" id="hair-loss-causes" aria-labelledby="hair-loss-causes-heading">
      <div className="site-chrome-shell">
        <div className="treatment-detail-heading"><h2 id="hair-loss-causes-heading">What causes hair fall and hair loss?</h2><p>Hair loss is not a single diagnosis. One person can have several contributing factors, for example temporary shedding over pre-existing pattern hair loss. The table explains common and less common causes, possible clues and why assessment differs.</p></div>
        <div className="hair-fall-table-wrap">
          <table className="hair-fall-causes-table" role="table">
            <caption>Possible causes, visible or reported clues and clinical assessment</caption>
            <thead role="rowgroup"><tr role="row"><th scope="col" id="hair-cause-column">Cause or type</th><th scope="col" id="hair-clue-column">What you may notice</th><th scope="col" id="hair-assessment-column">What a dermatologist considers</th></tr></thead>
            <tbody role="rowgroup">{hairFallCauses.map((row,index)=><tr key={row.cause} role="row"><th scope="row" role="rowheader" id={`hair-cause-${index}`} headers="hair-cause-column">{row.cause}</th><td role="cell" headers={`hair-cause-${index} hair-clue-column`}><span className="hair-table-mobile-label" aria-hidden="true">What you may notice</span>{row.clue}</td><td role="cell" headers={`hair-cause-${index} hair-assessment-column`}><span className="hair-table-mobile-label" aria-hidden="true">What the doctor considers</span>{row.assessment}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="hair-fall-evidence">Clues are not diagnoses. More information: <a href="#evidence-sources">clinical references</a>.</p>
      </div>
    </section>
  </>;
}

export function HairFallCarePointers() {
  return <section className="treatment-detail-section hair-fall-care" id="hair-loss-care">
    <div className="site-chrome-shell treatment-detail-split">
      <div><h2>Protect your hair while the cause is being assessed.</h2><p>Good hair-care habits may reduce avoidable breakage and traction. They cannot reverse every medical cause of hair loss.</p></div>
      <div><ul className="hair-fall-care-list">
        <li><strong>Choose gentle styling.</strong> Avoid repeated tight ponytails, braids and extensions; reduce excessive heat and chemical processing that can weaken shafts.</li>
        <li><strong>Eat a balanced diet.</strong> Adequate energy, protein and nutrients matter. Avoid crash diets or automatically taking high-dose supplements.</li>
        <li><strong>Look after the scalp.</strong> Use gentle cleaning and conditioning as suitable. Persistent itching, scaling or sores need diagnosis, not simply a stronger shampoo.</li>
        <li><strong>Keep a timeline.</strong> Note illnesses, childbirth, weight changes, medicines or symptoms, and bring photos if available. Do not stop prescription medicines without advice.</li>
        <li><strong>Seek early assessment.</strong> A changing hairline, widening part or recurrent shedding deserves attention even if the daily hair count seems small.</li>
      </ul><p className="hair-fall-evidence">Source: <a href="https://www.aad.org/public/diseases/hair-loss/treatment/tips" target="_blank" rel="noreferrer">AAD, dermatologist tips for managing hair loss</a>.</p></div>
    </div>
  </section>;
}
