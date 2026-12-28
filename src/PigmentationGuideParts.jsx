import TreatmentVideoLink from "./TreatmentVideoLink.jsx";
export function PigmentationMechanism() {
  return (
    <section className="treatment-detail-section pigmentation-mechanism" id="why-dark-marks-persist" aria-labelledby="pigmentation-mechanism-heading">
      <div className="site-chrome-shell treatment-detail-split">
        <div>
          <h2 id="pigmentation-mechanism-heading">Why can a dark mark remain after the skin has healed?</h2>
          <figure className="pigmentation-explainer">
            <video controls playsInline muted preload="none" poster="/pigmentation-treatment/pih-explainer-poster.png" width="1080" height="1080" aria-describedby="pigmentation-video-caption pigmentation-video-description">
              <source src="/pigmentation-treatment/pih-explainer.mp4" type="video/mp4" />
              Your browser does not support embedded video. Read the explanation alongside it.
            </video>
            <figcaption id="pigmentation-video-caption">Why marks can outlast inflammation. 20-second silent, captioned illustration of post-inflammatory hyperpigmentation; individual pigment patterns and response vary.</figcaption>
              <TreatmentVideoLink slug="pigmentation-treatment"/>
          </figure>
        </div>
        <div>
          <p className="treatment-detail-large">An acne spot, rash, injury or reaction to a product can trigger the skin's pigment-producing cells (melanocytes) to make and distribute more melanin. The inflammation may settle before that extra pigment clears. The remaining flat mark is called post-inflammatory hyperpigmentation.</p>
          <p>Extra pigment in the outer skin layer (epidermis) is often brown and tends to fade more readily. In some cases, pigment is deposited deeper in the skin (dermis), where it can appear grey-brown and persist longer. Both patterns can coexist. The colour alone is not enough to establish the diagnosis or pigment depth, so assessment matters before choosing treatment.</p>
          <p id="pigmentation-video-description">Inflammation can increase melanin production. Pigment can remain in the surface layer of skin and, in some cases, settle deeper. Control the trigger, protect the skin, and choose treatment after assessment. Deeper pigmentation can fade more slowly.</p>
          <p className="pigmentation-evidence">Sources: <a href="https://dermnetnz.org/topics/postinflammatory-hyperpigmentation" target="_blank" rel="noreferrer">DermNet, post-inflammatory hyperpigmentation</a> and <a href="https://doi.org/10.1111/jdv.70185" target="_blank" rel="noreferrer">global consensus on management of melanin hyperpigmentation disorders</a>.</p>
        </div>
      </div>
    </section>
  );
}

export function PigmentationCarePlan() {
  return (
    <section className="treatment-detail-section pigmentation-care-plan" id="pigmentation-care-plan">
      <div className="site-chrome-shell treatment-detail-split">
        <div><h2>What does a stepwise plan look like?</h2></div>
        <div>
          <h3>Settle the trigger first</h3>
          <p>If new acne spots, eczema or product reactions are still appearing, treating those problems helps reduce the formation of new dark marks. A tolerable skin-care routine and protection from sun exposure support recovery.</p>
          <h3>Target the pigment</h3>
          <p>Depending on the diagnosis, a dermatologist may select products that reduce pigment formation or help the outer skin renew. Regular broad-spectrum sun protection helps prevent additional darkening; for exposed areas, an iron-oxide-containing tinted sunscreen can be useful against visible light as well.</p>
          <h3>Review response before escalating</h3>
          <p>Pigment can fade gradually while deeper marks remain. A peel or laser is not the automatic next step. Review the cause, response and skin tolerance before any selected procedure; additional irritation can create further pigmentation, especially in skin that is prone to dark marks.</p>
          <p className="pigmentation-evidence">Sources: <a href="https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots" target="_blank" rel="noreferrer">American Academy of Dermatology, fading dark spots</a> and <a href="https://doi.org/10.1111/jdv.70185" target="_blank" rel="noreferrer">global consensus</a>.</p>
        </div>
      </div>
    </section>
  );
}
