import TreatmentVideoLink from "./TreatmentVideoLink.jsx";
export function MelasmaMaintenanceExplainer() {
  return (
    <section className="treatment-detail-section melasma-mechanism" id="why-melasma-needs-maintenance" aria-labelledby="melasma-mechanism-heading">
      <div className="site-chrome-shell treatment-detail-split">
        <div>
          <h2 id="melasma-mechanism-heading">Why does melasma need treatment and maintenance?</h2>
          <figure className="melasma-explainer">
            <video controls playsInline muted preload="none" poster="/melasma-treatment/melasma-explainer-poster.png" width="1080" height="1080" aria-describedby="melasma-video-caption melasma-video-description">
              <source src="/melasma-treatment/melasma-explainer.mp4" type="video/mp4" />
              Your browser does not support embedded video. Read the explanation alongside it.
            </video>
            <figcaption id="melasma-video-caption">Why melasma can return: a 20-second schematic of excess pigment, possible gradual improvement and ongoing maintenance; not a patient result.</figcaption>
              <TreatmentVideoLink slug="melasma-treatment"/>
          </figure>
        </div>
        <div>
          <p className="treatment-detail-large">Melasma involves excess melanin in affected areas. In susceptible skin, sunlight can stimulate pigment production; ultraviolet and visible light both matter. Hormonal changes and inherited susceptibility can contribute. This is different from a flat mark left by a healed pimple, even though the two concerns may coexist.</p>
          <p>Treatment aims to reduce darkening in the affected patches, not to change the surrounding natural skin colour. A patch may become less noticeable as pigment decreases, yet the tendency to produce excess pigment can remain. Some people have persistent or mixed-depth pigmentation and only partial improvement. That is why protection and a clinician-guided maintenance plan remain important when the skin is looking better.</p>
          <p id="melasma-video-description">UV and visible light may stimulate excess pigment in melasma. Personalised care and light protection may reduce the intensity of patches without changing the natural skin colour. Some pigment may remain. Because the tendency to darken can persist, daily protection and an agreed maintenance plan matter even after improvement.</p>
          <p className="melasma-evidence">Sources: <a href="https://dermnetnz.org/topics/melasma" target="_blank" rel="noreferrer">DermNet, melasma</a> and <a href="https://www.aad.org/public/diseases/a-z/melasma-overview" target="_blank" rel="noreferrer">American Academy of Dermatology, melasma overview</a>.</p>
        </div>
      </div>
    </section>
  );
}

export function MelasmaMaintenanceReview() {
  return (
    <section className="treatment-detail-section melasma-maintenance-review" id="melasma-maintenance-review">
      <div className="site-chrome-shell treatment-detail-split">
        <div><h2>What should a maintenance review check?</h2></div>
        <div>
          <h3>Compare the same areas</h3>
          <p>A series of photographs taken in the same position, lighting and without makeup can help the clinician compare the intensity and extent of the patches. Skin appearance in different lighting is not a reliable measure of progress.</p>
          <h3>Review tolerability and daily habits</h3>
          <p>Discuss whether the prescribed products cause irritation, and whether sun protection is practical for your routine. Irritation may worsen pigmentation. A clinician can adjust the regimen instead of repeatedly adding stronger products.</p>
          <h3>Agree what changes when the initial course ends</h3>
          <p>Prescription combinations may have duration limits. If pigmentation has improved, the clinician may select a gentler maintenance approach; if it has worsened, the clinician reassesses the diagnosis, triggers and treatment tolerance before escalating. There is no universal maintenance prescription or guaranteed clear-skin endpoint.</p>
          <p className="melasma-evidence">Sources: <a href="https://dermnetnz.org/topics/melasma" target="_blank" rel="noreferrer">DermNet, melasma</a>, <a href="https://www.aad.org/public/diseases/a-z/melasma-treatment" target="_blank" rel="noreferrer">American Academy of Dermatology, diagnosis and treatment</a> and <a href="https://www.aad.org/public/diseases/a-z/melasma-self-care" target="_blank" rel="noreferrer">self-care</a>.</p>
        </div>
      </div>
    </section>
  );
}
