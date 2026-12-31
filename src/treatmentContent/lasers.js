// Patient education; source links support treatment principles, not guaranteed individual outcomes.
export const laserContent = {
  "laser-hair-reduction": {
    updatedAt: "2026-12-23",
    summary: "Laser hair reduction uses light absorbed by pigment in a hair follicle to reduce future growth. It is most useful for suitable pigmented hair and normally requires repeated visits because follicles grow in cycles. A consultation should establish the treatment area, hair characteristics, skin tone and likely maintenance needs. The appropriate goal is sustained reduction, rather than a promise that every hair disappears permanently.",
    goodFor: ["Unwanted pigmented facial or body hair", "Reducing the frequency of shaving", "Selected ingrown-hair concerns after diagnosis"],
    assessment: "The consultation considers hair colour and thickness, recent tanning, previous burns or pigment changes, medicines and active skin disease. New or rapidly increasing facial hair may need evaluation for an underlying hormonal cause. Ask which device and settings are suitable for your skin, how the eyes are protected and whether a test area is appropriate.",
    options: [
      { name: "Laser selection", detail: "Different wavelengths and cooling systems suit different combinations of hair and skin. The device name alone does not establish suitability." },
      { name: "Temporary methods", detail: "Shaving or trimming can manage growth between visits. Follow preparation instructions about waxing or plucking, which remove the follicular target." },
      { name: "Medical assessment", detail: "Treating an underlying driver of unwanted hair may be necessary alongside a procedure; laser does not correct hormonal disease." }
    ],
    course: "Expect a series rather than a single visit. Intervals depend on the area and regrowth cycle; facial and body schedules need not be identical. Your clinician should review the actual response before adding sessions, and explain when maintenance might be useful.",
    recovery: "Short-lived redness and swelling around follicles can occur. Follow the prescribed cooling, skin-care and sun-protection instructions, and avoid irritating a recently treated area. Most people can resume ordinary activities quickly, but exercise, heat and product restrictions should be individualized.",
    results: "Regrowth may become less dense or finer over successive treatments. Hair colour, body site, hormonal influences and settings affect the outcome. White or grey hair generally provides a poor pigment target. Maintenance may be needed even after a useful initial response.",
    risks: "Possible complications include burns, blistering, infection, darker or lighter patches and scarring. Eye protection is essential. Unwanted hair stimulation can occasionally occur, particularly around some facial treatment areas. Report severe pain, blistering or a worsening skin reaction promptly rather than waiting for the next session.",
    alternatives: ["laser-beard-shaping", "hair-fall-consultation", "pigmentation-treatment"],
    faqs: [
      { question: "Is laser hair reduction the same as permanent hair removal?", answer: "No. A successful course can produce a lasting reduction in growth, but some follicles may regrow and hormonal changes can affect the area. Avoid interpreting a package size as a guarantee of complete permanent removal." },
      { question: "Can darker skin be treated?", answer: "Often yes, when the device, cooling and settings are selected appropriately. Recent tanning and a history of pigmentation still matter. Ask about the clinician’s assessment of burn risk and the reason for the chosen wavelength." },
      { question: "Should I stop shaving before the appointment?", answer: "Preparation commonly differs from waxing or plucking. Follow the clinic’s instructions for the timing of shaving and discuss any recent hair-removal method before treatment; do not assume that growing the hair long improves results." }
    ],
    sources: [
      { label: "American Academy of Dermatology: laser hair removal questions", url: "https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs" },
      { label: "DermNet: Nd:YAG laser treatment and uses", url: "https://dermnetnz.org/topics/ndyag-laser-treatment" },
      { label: "Mayo Clinic: laser hair removal and typical treatment course", url: "https://www.mayoclinic.org/tests-procedures/laser-hair-removal/about/pac-20394555" },
      { label: "Kolinko et al.: hair-growth phase and laser response", url: "https://pubmed.ncbi.nlm.nih.gov/10637001/" },
      { label: "ASPS: laser hair removal procedure and recovery", url: "https://www.plasticsurgery.org/news/blog/laser-hair-removal-a-step-by-step-process" },
      { label: "Cleveland Clinic: timing, growth phases and expectations", url: "https://my.clevelandclinic.org/health/treatments/21757-laser-hair-removal" },
      { label: "Snast et al.: systematic review of paradoxical hypertrichosis", url: "https://pubmed.ncbi.nlm.nih.gov/34057666/" }
    ]
  },
  "laser-beard-shaping": {
    summary: "Laser beard shaping reduces selected hairs outside an agreed beard outline, usually on the cheeks or neck. It can make a maintained beard boundary easier to manage, but it is not a temporary styling tool. Because reduction can persist, conservative marking and discussion of future beard preferences matter as much as the technology. Razor bumps also need diagnosis before assuming that contour treatment is the right solution.",
    goodFor: ["A stable, clearly agreed cheek or neck boundary", "Unwanted coarse hairs outside the intended beard", "Selected recurrent ingrown hairs after assessment"],
    assessment: "Bring examples of the beard shape you actually want to maintain. The clinician should assess density, natural asymmetry, shaving-related inflammation, skin tone and any tendency to scar. Distinguish ingrown hairs from bacterial folliculitis or other eruptions. Do not treat through an active infection simply to keep to a cosmetic schedule.",
    options: [
      { name: "Conservative boundary reduction", detail: "Treat only hairs beyond a reviewed outline, leaving room for natural asymmetry and future styling." },
      { name: "Razor-bump management", detail: "Changes to shaving technique and medical treatment may be useful when inflammation is the primary concern, with hair reduction considered selectively." },
      { name: "Trimming instead of reduction", detail: "Temporary grooming remains the more flexible choice when the desired outline changes often or a fuller beard may be wanted later." }
    ],
    course: "Multiple visits may be needed as different hairs enter the growth phase. Reconfirm the marked shape at each appointment rather than automatically expanding the treated zone. Review patchiness, skin response and regrowth before deciding the next interval or whether further reduction is desirable.",
    recovery: "Temporary warmth, redness or small follicular bumps may follow treatment. Use the advised gentle care and sun protection, and ask when shaving can restart. Avoid picking ingrown hairs or using abrasive grooming products while the skin is irritated.",
    results: "The intended change is less growth outside the beard boundary and potentially easier grooming. Laser does not add density inside a patchy beard. The reduced outline may persist even if fashions or preferences change, so an aggressively sharp contour can be difficult to reverse.",
    risks: "Uneven reduction, burns, pigment change, scarring and occasionally stimulated growth are possible. A permanently over-reduced cheek or neck line is an important cosmetic risk even when the skin heals normally. Eye safety, appropriate settings and careful marking remain essential during every visit.",
    alternatives: ["laser-hair-reduction", "acne-treatment", "pigmentation-treatment"],
    faqs: [
      { question: "Can I change the beard line after laser shaping?", answer: "You can continue trimming the remaining beard, but hair reduced by laser may not reliably return. Start conservatively if you are unsure about the eventual shape; a photograph of a fashionable contour is not a reason to remove a large margin." },
      { question: "Will beard laser cure all shaving bumps?", answer: "Not necessarily. Ingrown hairs, infection and acne can look similar. Reducing suitable coarse hairs may help selected ingrown-hair problems, while another diagnosis may require a different treatment." },
      { question: "Can laser make a sparse beard fuller?", answer: "No. This procedure reduces unwanted growth. It does not create new follicles or correct gaps within the beard, and poor planning can make existing asymmetry more visible." }
    ],
    sources: [
      { label: "DermNet: pseudofolliculitis barbae and shaving bumps", url: "https://dermnetnz.org/topics/pseudofolliculitis-barbae" },
      { label: "DermNet: laser therapy in skin of colour", url: "https://dermnetnz.org/topics/laser-therapy-in-skin-of-colour" }
    ]
  },
  "pigmentation-laser-treatment": {
    summary: "Pigmentation laser treatment uses selected light wavelengths to address an appropriately diagnosed pigment concern. A sun spot, acne mark and melasma patch are not interchangeable targets. Lasers can help some conditions, but can worsen others through inflammation or rebound pigmentation. The first decision is therefore the diagnosis and whether a procedure adds value beyond sun protection and topical treatment, rather than choosing a laser by its marketing name.",
    goodFor: ["Selected diagnosed benign pigment lesions", "Persistent uneven tone after clinical evaluation", "Patients able to follow preparation and sun-protection advice"],
    assessment: "The dermatologist evaluates the pattern, depth and duration of pigmentation and checks whether a changing lesion needs a different investigation. Previous skin-lightening products, steroid mixtures, pregnancy-related changes and earlier laser reactions are relevant. Darker skin and a history of post-inflammatory marks require particular care when deciding settings and whether to test a small area.",
    options: [
      { name: "Pigment-directed laser", detail: "A wavelength and pulse approach may be chosen for a specific pigment target; suitability is diagnosis-dependent." },
      { name: "Topical and light-protection plan", detail: "Managing the cause of pigmentation and maintaining sun protection may be more important than a device session." },
      { name: "Selected peels or observation", detail: "An alternative procedure or simply avoiding additional injury may be appropriate when inflammation is likely to aggravate the problem." }
    ],
    course: "The plan may involve one focal treatment or a staged course, depending on the lesion and technique. Allow pigment response and inflammation to settle before judging progress. Melasma needs long-term management; repeated laser sessions should not be promised as a permanent cure.",
    recovery: "Some techniques cause temporary darkening, redness or crusting before the treated spot settles. Others produce less visible surface change. Follow the exact aftercare plan and do not peel crusts or restart irritating brightening products early because the area looks temporarily darker.",
    results: "The goal is a suitable reduction in the diagnosed pigment, not universal skin whitening. Response differs by depth and cause. New sun exposure or continuing inflammation may create further pigmentation, and melasma can recur even after a visible improvement.",
    risks: "Darker patches, pale spots, burns, scarring and recurrence are possible. Melasma can flare after heat or procedural inflammation. A suspicious or changing lesion should not be cosmetically lasered without assessment, because obscuring its appearance may delay the correct diagnosis.",
    alternatives: ["pigmentation-treatment", "melasma-treatment", "chemical-peels"],
    faqs: [
      { question: "Is laser the best first treatment for melasma?", answer: "Not automatically. Melasma commonly requires light protection, suitable topical care and maintenance. A device may be considered selectively for a persistent case, but the possibility of recurrence or worsening should be discussed first." },
      { question: "Why do some dark spots look darker after a session?", answer: "Temporary darkening can be part of the response to some focal pigment treatments, but it can also reflect inflammation or a complication. Ask what is expected for your exact technique and seek review if the reaction exceeds those instructions." },
      { question: "Will pigment laser remove acne scars?", answer: "Pigment marks are colour changes; depressed scars are structural changes. A pigment-directed session does not necessarily remodel scar depth. Patients with both concerns may need separate goals and a staged plan." }
    ],
    sources: [
      { label: "DermNet: melasma treatment and procedural cautions", url: "https://dermnetnz.org/topics/melasma" },
      { label: "DermNet: post-inflammatory hyperpigmentation", url: "https://dermnetnz.org/topics/postinflammatory-hyperpigmentation" }
    ]
  },
  "carbon-laser-facial": {
    summary: "A carbon laser facial combines a topical carbon suspension with a laser protocol, commonly a Q-switched Nd:YAG approach. It is discussed for oiliness, visible pores and selected acne concerns. Small clinical studies report improvement in some patients, but protocols differ and the evidence does not establish permanent pore closure, detoxification or a cure for acne. Medical acne assessment remains important when breakouts are persistent, painful or causing scars.",
    goodFor: ["Selected oiliness or pore-appearance concerns", "Some acne presentations after assessment", "Patients seeking a discussion of a procedural adjunct"],
    assessment: "The clinician should first distinguish active acne from rosacea, folliculitis and an irritated skin barrier. Review recent peels, retinoids or other irritating products, tanning, sensitivity and previous laser reactions. Ask what the proposed treatment is intended to improve and which part of that goal has evidence beyond a temporary cosmetic change.",
    options: [
      { name: "Carbon-assisted laser protocol", detail: "A carbon preparation is applied and treated with a selected laser technique. Exact device parameters and preparation should be explained beforehand." },
      { name: "Standard acne care", detail: "Established topical or prescription treatment addresses acne mechanisms and may be more appropriate than repeated facials." },
      { name: "Targeted skin-care or peel plan", detail: "Oiliness, congestion and uneven tone may have different causes, so an alternative approach can be preferable to combining multiple procedures." }
    ],
    course: "Published studies use short courses with varying intervals; they do not define a universal maintenance schedule. Agree a limited initial plan and a meaningful review point. If there is no useful change in the original concern, reconsider the treatment rather than continuing sessions automatically.",
    recovery: "Transient redness, warmth or sensitivity can occur despite the term facial. Follow the advised cleansing and moisturizing routine and avoid extra exfoliation while the skin settles. Discuss when active acne products can be resumed instead of layering them over a fresh laser treatment.",
    results: "Some patients notice less oiliness or a temporary improvement in skin appearance. Small studies of acne and pores are encouraging but cannot predict an individual outcome or prove durable superiority to standard care. Pores remain normal skin structures and cannot be permanently closed.",
    risks: "Possible harms include irritation, burns, pigment changes and an acne flare. Evidence from a small study with few recorded adverse events does not mean that a procedure is risk-free. Eye protection and appropriate laser technique are still necessary, including for darker skin tones.",
    alternatives: ["acne-treatment", "chemical-peels", "medifacials"],
    faqs: [
      { question: "Is a carbon facial a detox treatment?", answer: "Detox is not a well-defined clinical outcome for this procedure. Ask whether the target is acne lesions, oiliness or appearance, how improvement will be assessed and how long any observed change is expected to last." },
      { question: "Does it replace prescription acne treatment?", answer: "No. The available procedural studies do not make it a universal substitute for established acne care. Painful nodules, recurrent breakouts and scarring particularly warrant a medical plan." },
      { question: "Can a carbon peel permanently shrink pores?", answer: "It may change how pores appear in some patients, but permanent closure is not a realistic promise. Results are influenced by sebum, skin texture, lighting and the underlying condition." }
    ],
    sources: [
      { label: "JCAS: prospective carbon-peel study in acne and skin of colour", url: "https://jcasonline.com/efficacy-of-carbon-peel-laser-in-acne-vulgaris-in-skin-of-color-a-single-center-prospective-study/" },
      { label: "Randomized clinical study of carbon-assisted Nd:YAG for acne", url: "https://pubmed.ncbi.nlm.nih.gov/22033354/" },
      { label: "Split-face trial of carbon-assisted laser for enlarged pores", url: "https://pubmed.ncbi.nlm.nih.gov/20961349/" }
    ]
  },
  "acne-scar-resurfacing": {
    summary: "Acne-scar resurfacing uses controlled laser injury to encourage collagen remodelling and soften uneven texture. Fractional treatment leaves intervening areas untreated, and may be ablative or non-ablative. The choice depends on scar depth, skin tone and acceptable recovery. Resurfacing is one part of scar management: tethered rolling scars or deep narrow pits can require a different technique before, alongside or instead of surface treatment.",
    goodFor: ["Selected shallow boxcar or textural acne scars", "Mixed scars within a combination plan", "Patients with controlled acne and realistic recovery expectations"],
    assessment: "Scar mapping should distinguish rolling, boxcar and ice-pick scars from flat brown marks or redness. The clinician reviews active acne, previous procedures, medicines, cold sores, pigment response and a tendency to form raised scars. Discuss both surface healing and the longer remodelling period, particularly if work or an event limits recovery time.",
    options: [
      { name: "Ablative fractional resurfacing", detail: "Fractional CO2 or other suitable ablative techniques can address texture but generally require more visible recovery." },
      { name: "Non-ablative fractional treatment", detail: "A collagen-directed approach may suit selected scars when a gentler surface-recovery profile is important, although multiple treatments may be needed." },
      { name: "Scar-directed combinations", detail: "Subcision releases selected tethering, while targeted scar techniques address deep pits. Resurfacing does not perform either role automatically." }
    ],
    course: "Expect staged treatment and review rather than a guarantee tied to a fixed package. The technique, depth and healing response determine intervals. Collagen changes develop over months, so judging the need for further treatment immediately after redness settles can underestimate the eventual response.",
    recovery: "Recovery ranges from redness and swelling to crusting and a longer period of visible healing, depending on the technique. Use prescribed wound care and sun protection. Do not pick peeling skin, and ask when makeup, shaving and active skin products can safely restart.",
    results: "Scars may become shallower and edges less conspicuous, but complete removal is not a reasonable universal goal. Lighting affects apparent texture. Comparable photographs and a review after remodelling are more useful than judging temporary smoothness from early swelling.",
    risks: "Infection, cold-sore reactivation, prolonged redness, pigment changes and further scarring are possible. Darker skin needs careful treatment selection and aftercare. Seek review for increasing pain, spreading redness, discharge or delayed healing instead of treating these changes with unprescribed products.",
    alternatives: ["acne-scar-treatment", "mnrf", "microneedling-with-dermapen"],
    faqs: [
      { question: "Is resurfacing enough for deep acne scars?", answer: "Not always. Narrow deep scars, sharply edged defects and tethered depressions may need targeted procedures. A combination plan should explain what each technique contributes rather than assuming every scar responds to more laser energy." },
      { question: "Are acne marks and acne scars treated the same way?", answer: "No. Flat pigmentation and redness concern colour, whereas scars concern tissue shape or volume. Both can coexist, but each needs a clear treatment goal." },
      { question: "Why wait before judging the final result?", answer: "Early swelling can conceal depressions, while new collagen develops more slowly. An appropriate follow-up period helps separate temporary treatment effects from a lasting texture change." }
    ],
    sources: [
      { label: "American Academy of Dermatology: acne-scar treatment planning", url: "https://www.aad.org/public/diseases/acne/derm-treat/scars/treatment" },
      { label: "DermNet: fractional laser treatment and recovery", url: "https://dermnetnz.org/topics/fractional-laser-treatment" }
    ]
  },
  "erbium-glass-laser": {
    summary: "Erbium-glass laser treatment is a non-ablative approach, often using fractional technology, that heats selected tissue to encourage collagen remodelling while avoiding full surface ablation. It may be considered for some acne scars, fine lines or textural concerns. It is different from an ablative Er:YAG laser, despite the shared word erbium. Device specification, scar type and recovery priorities determine whether it is a useful option.",
    goodFor: ["Selected acne-scar texture", "Some fine-line and photodamage concerns", "Patients comparing non-ablative and ablative recovery"],
    assessment: "The dermatologist identifies whether the main issue is a scar, pigment, active inflammation or skin laxity. Previous laser response, tanning, cold sores and medicines should be reviewed. Ask for the exact wavelength and whether treatment is fractional, since a broad label cannot describe the exposure, expected recovery or suitability for your skin tone.",
    options: [
      { name: "Non-ablative erbium-glass treatment", detail: "A selected protocol can target collagen remodelling without the same surface removal used in ablative resurfacing." },
      { name: "Other fractional devices", detail: "Ablative fractional CO2 and other non-ablative devices offer different balances of recovery and effect; they are not interchangeable by brand name." },
      { name: "Combined scar correction", detail: "Tethering and deep pits may require separate scar-directed work even when the surrounding texture is treated with erbium-glass." }
    ],
    course: "A series may be proposed with healing and response reviewed between sessions. Clinical studies use different devices and protocols, so their session counts should not become a universal prescription. Improvement is assessed over subsequent months rather than by the amount of redness immediately after treatment.",
    recovery: "Temporary redness, swelling or a rough skin feel can occur. A non-ablative procedure can still require adjustments to skin care and sun exposure. Plan the recovery around the actual settings and treated area rather than assuming that non-ablative means no aftercare.",
    results: "Selected patients may develop a smoother texture or softer fine lines. Research supports possible benefit, but small studies and differing protocols limit predictions. Deep scar structure or substantial loose skin may remain unchanged and should not be presented as a failed promise of complete correction.",
    risks: "Pigment changes, burns, infection, cold-sore reactivation and scarring remain possible. An apparently intact skin surface does not eliminate thermal injury risk. Discuss a past history of post-inflammatory darkening and seek prompt advice for blistering, severe pain or unexpectedly prolonged inflammation.",
    alternatives: ["acne-scar-resurfacing", "mnrf", "microneedling-with-dermapen"],
    faqs: [
      { question: "Is erbium-glass the same as Er:YAG resurfacing?", answer: "No. These refer to different laser systems. Erbium-glass is commonly used for non-ablative treatment, whereas Er:YAG can be used for ablative resurfacing. Ask which actual device and technique are being proposed." },
      { question: "Is it stronger or better than fractional CO2?", answer: "There is no universal winner. The clinical target, skin tone, device parameters, desired degree of change and willingness to accept downtime determine the useful comparison." },
      { question: "Can it correct every type of acne scar?", answer: "No. It can contribute to texture improvement in selected scars, but tethered or deep focal defects may need additional methods. A treatment plan should name those limitations before a course begins." }
    ],
    sources: [
      { label: "Clinical study of 1540-nm fractional erbium-glass facial rejuvenation", url: "https://onlinelibrary.wiley.com/doi/abs/10.1111/jocd.13958" },
      { label: "Randomized trial of non-ablative erbium-glass in Asian acne scars", url: "https://pubmed.ncbi.nlm.nih.gov/32603006/" },
      { label: "DermNet: non-ablative and fractional laser techniques", url: "https://dermnetnz.org/topics/fractional-laser-treatment" }
    ]
  },
  "mnrf": {
    updatedAt: "2026-12-31",
    compactReferences: true,
    summary: "MNRF means microneedling radiofrequency. Fine electrodes enter the skin and deliver radiofrequency energy at selected depths, creating controlled thermal injury intended to stimulate remodelling. It may be considered for some atrophic acne scars or textural concerns. It is a medical procedure with device- and technique-dependent risks, not simply an enhanced facial. Evidence of benefit must be weighed against the possibility of burns, scarring and damage beneath the skin.",
    goodFor: ["Selected rolling or boxcar acne scars", "Texture concerns with an appropriate clinical target", "Patients considering a staged combination scar plan"],
    assessment: "The consultation should identify scar type, tissue thickness and whether tethering needs release. Medical history, implants, medicines, active infection, previous procedures and pigment response matter. Ask which device will be used, the clinician’s relevant training and how depth is selected. A label such as safe for all skin types should not replace an individual risk assessment.",
    options: [
      { name: "Radiofrequency microneedling", detail: "Needles deliver energy into selected tissue layers. The intended target and treatment depth should be explained for the particular area." },
      { name: "Mechanical microneedling", detail: "Needling without radiofrequency has a different injury mechanism and risk profile; it should not be described as the same procedure." },
      { name: "Scar-directed alternatives", detail: "Subcision, fractional laser or focal scar techniques may be more appropriate for parts of a mixed scar pattern." }
    ],
    course: "A suitable acne-scar treatment course may range from 4–10 sessions. The dermatologist personalises the number and spacing of visits to scar depth, number, size, area, skin thickness, healing response and realistic expectations. Some patients may need a different course or combination care. Reassess healing before repeating; more sessions or deeper energy do not automatically mean better results.",
    recovery: "Redness, tenderness, swelling and small crusts can occur, with recovery influenced by settings and the area. Follow gentle aftercare and avoid unapproved products on recently treated skin. Persistent worsening pain, blistering or an unexpected change in facial contour warrants clinical review.",
    results: "Some patients obtain softer acne-scar texture over time; the degree of response varies. It does not reliably erase scars, release all tethering or replace surgery for substantial laxity. Compare healed photographs after the planned remodelling interval rather than relying on early swelling.",
    risks: "The FDA’s October 2025 safety communication describes reports of serious harm with certain RF-microneedling uses, including burns, scarring, fat loss, disfigurement and nerve damage. Ordinary short-term redness is not the only relevant risk. Product clearance, operator training and anatomical judgment all require discussion.",
    alternatives: ["acne-scar-treatment", "fractional-co2-laser-resurfacing", "erbium-glass-laser", "microneedling-with-dermapen"],
    faqs: [
      { question: "Is MNRF the same as Dermapen microneedling?", answer: "No. Mechanical microneedling creates punctures without delivering radiofrequency heat. MNRF combines penetration and energy delivery, so its risks, settings and suitability must be assessed separately." },
      { question: "Can MNRF cause unwanted facial fat loss?", answer: "Fat loss has been reported among serious complications of certain RF-microneedling uses. It should not be dismissed as impossible. Discuss anatomy, depth, the actual device and alternatives with a qualified clinician." },
      { question: "Does darker skin make MNRF risk-free?", answer: "No. Some studies explore its usefulness in darker skin, but pigment change and other complications remain possible. Skin tone is one factor in a broader assessment, not a guarantee of safety." },
      {"question": "Is MNRF a better choice than fractional CO₂ laser for acne scars?", "answer": "Neither is better for everyone. Both may soften selected atrophic scars. Studies of particular techniques suggest RF microneedling may involve less visible recovery or pigment change for some patients; it is not risk-free. Choose based on scar structure, anatomy and healing history with a dermatologist."},
      {"question": "Do I need a new microneedle cartridge at every session?", "answer": "Yes. A new sterile cartridge for each patient and treatment session is the FDA’s safety recommendation. Ask about the specific device instructions and infection-prevention practices. Reusing cartridges can pose an infection risk."},
      {"question": "Can MNRF alone release a tethered rolling acne scar?", "answer": "Not reliably. Some scars are anchored by fibrous bands. A dermatologist may consider subcision or another focal intervention for that component and combine or stage other procedures if appropriate."},
      {"question": "What symptoms should prompt a call after RF microneedling?", "answer": "Temporary redness or tenderness can occur, but worsening pain, blistering, spreading redness, discharge, unusual facial contour changes or persistent new numbness or weakness should be assessed promptly. Severe or rapidly worsening symptoms warrant urgent care."},
      {"question": "How many MNRF sessions are needed for acne scars?", "answer": "For suitable patients, an indicative course may range from 4 to 10 sessions, depending on scar depth, number, area, size, skin thickness, healing response and realistic expectations. Some patients need a different course or combination care. The dermatologist reassesses progress before further treatment."},
      {"question": "Do I need to prepare my skin before MNRF?", "answer": "The dermatologist decides whether priming or treatment of active acne, infection or skin irritation is needed. Discuss current skin products, medicines, recent procedures and sun exposure. Follow individual instructions rather than changing prescription products yourself."},
      {"question": "When can I restart retinol, acids and makeup after MNRF?", "answer": "Restart gradually when healing has progressed and your dermatologist confirms it is appropriate. Recovery and sensitivity vary. During recovery, use the recommended gentle skin-care plan and sun protection."},
      {"question": "Does MNRF hurt?", "answer": "A topical numbing agent may be used when appropriate. Some people still experience heat, pressure or discomfort; tell the clinician if pain is unexpected. Comfort varies."}
    ],
    sources: [
      { label: "FDA: potential serious risks of RF microneedling, October 2025", url: "https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication" },
      { label: "JCAS: clinical study of MNRF for acne scars", url: "https://jcasonline.com/efficacy-and-safety-of-microneedling-radiofrequency-in-acne-scars/" },
      { label: "FDA: microneedling devices and treatment limitations", url: "https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices" },
      {"label": "Min et al.: clinical RF microneedling mechanism study", "url": "https://pubmed.ncbi.nlm.nih.gov/26472097/"},
      {"label": "Randomized split-face comparison of MNRF and CO₂", "url": "https://pubmed.ncbi.nlm.nih.gov/42312398/"},
      {"label": "FDA: microneedling benefits, risks and skin care", "url": "https://www.fda.gov/consumers/consumer-updates/microneedling-devices-getting-point-benefits-risks-and-safety"}
    ]
  },
  "skin-tightening-devices": {
    summary: "Skin-tightening devices use a selected energy source, such as radiofrequency, ultrasound or certain lasers, to seek gradual improvement in mild laxity. They are a group of different procedures rather than one treatment. Expected changes are usually more limited than a surgical lift, and facial hollowing, excess skin and dynamic wrinkles are different concerns. Assessment should establish what is actually changing before selecting a technology or package.",
    goodFor: ["Selected mild skin laxity", "Patients comparing nonsurgical options and surgery", "A defined area with realistic gradual-change goals"],
    assessment: "The clinician examines skin quality, loose tissue, volume distribution and the anatomical area. Review prior fillers, implants, energy treatments, medical history and recent changes in weight. Ask what tissue layer is being targeted and what improvement can reasonably be measured. Extensive sagging may need a surgical opinion rather than escalation of a nonsurgical device course.",
    options: [
      { name: "Noninvasive radiofrequency or ultrasound", detail: "Selected devices deliver energy without inserting needles, with indications and recovery depending on the platform and area." },
      { name: "Resurfacing approaches", detail: "A laser may improve surface quality or fine lines, but that is not equivalent to repositioning a large amount of loose tissue." },
      { name: "Separate structural treatments", detail: "Volume restoration, wrinkle treatment or surgery may address a different cause of the concern. More than one approach is sometimes discussed." }
    ],
    course: "Some devices are used as a single treatment with later review; others require a series. A device-specific plan should state the expected review interval before any maintenance is proposed. Collagen response is gradual, so immediate tightening or swelling should not be presented as the durable result.",
    recovery: "Surface redness or temporary tenderness can follow some noninvasive techniques, while invasive or resurfacing procedures can have longer recovery. Request instructions for the actual device, not a generic no-downtime promise. Ask when to seek help for pain, a burn or altered sensation.",
    results: "The realistic goal is a selected improvement in firmness or fine texture, not a guaranteed facelift effect. Response and durability vary. A plan should acknowledge when fat, muscle movement or excess skin is responsible for the concern and may not respond to the chosen energy source.",
    risks: "Burns, pigment change, scarring, pain and nerve or underlying tissue injury are possible depending on the technology. Invasive RF microneedling must be distinguished from surface RF; serious complications including unwanted fat loss have been reported with certain RF-microneedling uses. Ask about device-specific safety information.",
    alternatives: ["hifu-treatment", "dermal-fillers", "wrinkle-relaxers"],
    faqs: [
      { question: "Can a device give the same result as a facelift?", answer: "Generally these procedures aim for a more modest change. Substantial excess skin and deeper structural ageing may need a different approach; a nonsurgical label should not be used to promise a surgical result." },
      { question: "Are HIFU, surface RF and MNRF interchangeable?", answer: "No. They deliver different forms of energy in different ways and at different depths. The useful question is which tissue problem is being addressed, with which device, and at what risk." },
      { question: "How can I judge whether treatment helped?", answer: "Agree the specific area and intended change beforehand. Comparable photographs after the appropriate response interval are more useful than a same-day impression influenced by swelling, lighting or facial expression." }
    ],
    sources: [
      { label: "American Academy of Dermatology: options for sagging skin", url: "https://www.aad.org/public/cosmetic/younger-looking/firm-sagging-skin" },
      { label: "American Society for Laser Medicine and Surgery: skin tightening", url: "https://www.aslms.org/topic/skin-tightening/" },
      { label: "FDA: important distinction and risks for RF microneedling", url: "https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication" }
    ]
  }
};
