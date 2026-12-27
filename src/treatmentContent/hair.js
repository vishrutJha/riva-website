const source = (label, url) => ({ label, url });

export const hairContent = {
  "hair-fall-consultation": {
    updatedAt: "2026-12-26",
    summary: "A hair-fall consultation identifies why hair is shedding, thinning or breaking before treatment is chosen. Temporary shedding after illness, childbirth or major weight change differs from gradual pattern hair loss, autoimmune alopecia and inflammatory scarring disorders. More than one process can occur together. The useful first step is an examination of the scalp and hair, rather than selecting a supplement, injection or shampoo from the amount of hair seen in the shower.",
    goodFor: ["Increased shedding or a widening part", "New patches, recession or reduced density", "Hair breakage or scalp symptoms needing diagnosis"],
    assessment: "Bring the timing of the change, photographs if available, recent illnesses, pregnancy history, weight changes and a list of medicines and supplements. Examination may include trichoscopy, a hair-pull assessment and a review of hair-care practices. Blood tests are selected from clinical findings; a scalp biopsy is reserved for situations where it will clarify the diagnosis.",
    options: [
      { name: "Trigger-directed care", detail: "Temporary shedding may improve when its underlying trigger resolves or a confirmed deficiency is corrected. Unnecessary treatment can add expense without addressing the cause." },
      { name: "Pattern-loss management", detail: "Gradual follicle miniaturisation may need ongoing medical treatment, with optional procedures chosen for the stage of loss." },
      { name: "Inflammatory scalp assessment", detail: "Pain, burning, significant scale, pustules or shiny patches require a different pathway, sometimes including biopsy and anti-inflammatory treatment." }
    ],
    course: "The first visit establishes a working diagnosis and a review plan. Hair-cycle changes are assessed over months, not days. Temporary shedding and continuing pattern loss need different follow-up schedules; a fixed injection package should not precede diagnosis. Standardised photographs can make later comparisons more reliable.",
    recovery: "Examination and trichoscopy usually require no downtime. If a blood test or biopsy is advised, its preparation and wound care are explained separately. Continue prescribed medicines unless the treating clinician advises a change; do not stop essential treatment because hair shedding has appeared.",
    results: "A useful consultation provides an explanation, relevant investigations if needed and realistic next steps. Reduced shedding does not immediately restore visible fullness: existing hairs must grow in length. Some causes are reversible, while others need continuing control or measures to preserve remaining hair.",
    risks: "Delaying assessment of painful, inflamed or rapidly expanding loss may allow avoidable damage. Seek prompt review for scalp sores, loss of follicular openings or eyebrow involvement. Supplements are not automatically beneficial and can interfere with tests or medicines; disclose them before investigations.",
    alternatives: ["pattern-hair-loss-treatment", "alopecia-treatment", "dandruff-and-scalp-treatment"],
    faqs: [
      { question: "Do I need every hair-fall blood test?", answer: "No. The history and scalp findings determine which tests are useful. A broad panel without a clinical question may not explain shedding or change treatment." },
      { question: "Can shedding and pattern hair loss occur together?", answer: "Yes. A temporary shedding episode can reveal previously subtle pattern thinning. Treating one process does not automatically address the other." },
      { question: "Does hair on the pillow prove permanent hair loss?", answer: "No. Shed hairs, broken shafts and progressive miniaturisation are different findings. Their pattern and duration matter more than a single day's count." },
      { question: "Can I come without previous photographs or blood-test reports?", answer: "Yes, they are helpful if available, but you do not need to arrange a panel of tests in advance. The clinician can begin with the history and examination and decide whether further information is needed." },
      { question: "Is it worth coming if the shedding has already slowed?", answer: "Yes. If density has changed, shedding has recurred or you have other scalp symptoms, the onset and earlier events may still be useful. A clinician can assess current findings and decide whether monitoring or further assessment is appropriate." },
      { question: "Why might a dermatologist check my eyebrows or nails as well as my scalp?", answer: "Some conditions that affect scalp hair can also affect other hair-bearing areas or nails. These additional findings may help narrow the diagnosis when relevant; they are not a sign that everyone needs further tests." },
      { question: "Should I bring the list of products I use on my hair?", answer: "Yes, include medicines, supplements and any scalp products, colouring, straightening or styling practices that have changed. If you use hair fibres or other concealers, tell the clinician so they can examine the scalp appropriately. Do not stop prescribed medicines on your own." }
    ],
    sources: [source("American Academy of Dermatology: hair-loss diagnosis and treatment", "https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat"), source("British Association of Dermatologists: telogen effluvium", "https://www.bad.org.uk/pils/telogen-effluvium"), source("NHS: hair loss", "https://www.nhs.uk/symptoms/hair-loss/"),
      source("DermNet: telogen effluvium", "https://dermnetnz.org/topics/telogen-effluvium"),
      source("American Academy of Dermatology: hair loss signs and symptoms", "https://www.aad.org/public/diseases/hair-loss/insider/begin"),
      source("American Academy of Dermatology: alopecia areata", "https://www.aad.org/public/diseases/hair-loss/types/alopecia"),
      source("DermNet: traction alopecia", "https://dermnetnz.org/topics/traction-alopecia"),
      source("DermNet: hair shedding", "https://dermnetnz.org/topics/hair-shedding"),
      source("DermNet: diffuse alopecia", "https://dermnetnz.org/topics/diffuse-alopecia"),
      source("DermNet: hair and scalp examination", "https://dermnetnz.org/cme/principles/examination-of-hair-and-scalp")]
  },
  "pattern-hair-loss-treatment": {
    updatedAt: "2026-12-28",
    summary: "Pattern hair loss, also called androgenetic alopecia, causes gradual miniaturisation of susceptible follicles. It commonly appears as a receding hairline or crown thinning in men and a widening part or reduced central density in women. Treatment aims to preserve existing hair and improve growth where follicles remain responsive. It is a long-term management problem, not a condition that a single shampoo or procedure reliably cures.",
    goodFor: ["Gradual crown or hairline thinning", "Widening part and reduced central density", "A confirmed diagnosis of pattern hair loss"],
    assessment: "The dermatologist reviews the distribution and pace of thinning, family history, scalp findings, medicines and previous treatments. Pregnancy plans and relevant hormonal symptoms affect prescribing decisions. Trichoscopy helps identify miniaturised hairs; sudden shedding, marked inflammation or discrete patches may indicate an additional diagnosis requiring separate care.",
    options: [
      { name: "Medical treatment", detail: "Topical minoxidil and selected prescription options may be considered after assessment. Suitability, side effects and pregnancy-related restrictions differ between treatments." },
      { name: "Adjunctive procedures", detail: "PRP or an appropriate light device may be discussed as additional options. Their evidence and treatment burden differ; they do not remove the need for a core management plan." },
      { name: "Coverage and surgical discussion", detail: "Camouflage can improve appearance immediately. Hair transplantation may suit selected stable patterns, but redistributes hair rather than preventing continuing loss." }
    ],
    course: "Regular treatment is usually assessed over several months, often with an initial comparison around six months. Some people need longer to judge a response. Continuing therapy is commonly needed to retain benefit; stopping an effective treatment can allow thinning to resume. Follow-up should assess tolerability as well as photographs.",
    recovery: "Medical management generally does not require time away from normal activity. Initial scalp irritation or a temporary change in shedding can occur with some treatments. Procedure-related recovery is explained separately. Use the agreed application method rather than increasing treatment in response to day-to-day fluctuations.",
    results: "Stabilising loss can be a meaningful outcome even when dramatic regrowth does not occur. Response depends on duration, remaining follicles, adherence and treatment choice. Established bare areas respond less predictably than earlier thinning. A full youthful hairline cannot be promised from medical or injection treatment.",
    risks: "Hair-loss medicines have different contraindications and potential adverse effects, including effects beyond the scalp. Oral options require individual prescribing and monitoring. Discuss pregnancy, breastfeeding, cardiovascular history and sexual or mood concerns where relevant. Do not buy prescription medicines or combine multiple products without a reviewed plan.",
    alternatives: ["hair-fall-consultation", "prp-hair-treatment", "low-level-light-therapy"],
    faqs: [
      { question: "Can pattern hair loss be permanently cured?", answer: "There is no treatment that reliably removes the inherited tendency. Many treatments work only while continued, so long-term maintenance should be discussed before starting." },
      { question: "Will PRP replace daily medical treatment?", answer: "Not automatically. PRP may be an adjunct for selected patients; whether to combine it with medicines depends on diagnosis, stage, tolerability and treatment preference." },
      { question: "Is a widening part always a hormone problem?", answer: "No. Female pattern hair loss can occur without a detectable hormone disorder. Tests are chosen when symptoms or examination suggest an additional cause." },
      { question: "Can I have pattern hair loss if I hardly notice any hairs falling?", answer: "Yes. As follicles produce narrower and shorter strands, the scalp can become more visible without a dramatic increase in shed hairs. Other causes can look similar; examination is needed." },
      { question: "Can minoxidil initially make shedding worse?", answer: "Some people experience a temporary increase in shedding when starting topical minoxidil. It does not prove treatment is working. Tell your clinician if it is marked or persistent, if you develop irritation, or if your scalp symptoms change." },
      { question: "Can I have pattern hair loss if neither parent is visibly bald?", answer: "Yes. Susceptibility can involve multiple inherited factors, and relatives may have different patterns or severity of thinning. Family history is useful, but a lack of obvious family hair loss does not rule it out." },
      { question: "Do I need a different plan if I am trying to conceive or breastfeeding?", answer: "Yes, bring this up before starting or continuing hair-loss medicines. Some treatments are unsuitable during pregnancy or breastfeeding, and individual medicines have different restrictions. Your dermatologist can discuss which approaches can safely be considered. Do not change prescribed medicines without medical advice." }
    ],
    sources: [source("American Academy of Dermatology: male pattern hair loss", "https://www.aad.org/public/diseases/hair-loss/treatment/male-pattern-hair-loss-treatment"), source("American Academy of Dermatology: female pattern hair loss", "https://www.aad.org/public/diseases/hair-loss/types/female-pattern"),
      source("DermNet: trichoscopy of generalised noncicatricial hair loss", "https://dermnetnz.org/topics/trichoscopy-of-generalised-noncicatricial-hair-loss"),
      source("DermNet: female pattern hair loss", "https://dermnetnz.org/topics/female-pattern-hair-loss"),
      source("American Academy of Dermatology: hair-loss diagnosis and treatment", "https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat")]
  },
  "alopecia-treatment": {
    summary: "Alopecia means hair loss, rather than a single diagnosis. Patchy alopecia areata is an immune-mediated condition; scarring alopecias involve inflammation that can permanently damage follicles. Pattern loss and temporary shedding have other mechanisms. Treatment must therefore follow an assessment of the type and activity of loss. A growth-promoting procedure alone is not an adequate substitute for controlling an active inflammatory or scarring process.",
    goodFor: ["New bald patches or eyebrow loss", "Scalp pain, burning or inflammation with thinning", "Unexplained loss requiring classification"],
    assessment: "The examination checks whether follicular openings remain visible, the shape of affected areas, scalp redness or scale, and hair or nail changes. The history includes autoimmune conditions, traction, medicines and the speed of progression. Trichoscopy may guide the assessment. A biopsy can distinguish overlapping disorders when scarring is suspected.",
    options: [
      { name: "Alopecia-areata treatment", detail: "Local anti-inflammatory treatment may suit limited patches. More extensive disease may need other therapies, including specialist systemic options after appropriate screening." },
      { name: "Scarring-alopecia control", detail: "The priority is reducing inflammation and preventing further loss. The treatment depends on the specific inflammatory disorder, not simply the amount of exposed scalp." },
      { name: "Supportive care", detail: "Gentle hair practices, camouflage and support for the psychological impact can accompany medical treatment. Regrowth support is considered only where follicles remain viable." }
    ],
    course: "There is no universal session count for alopecia. Review may be relatively frequent while a condition is active and less frequent after stabilisation. Alopecia areata can relapse, while scarring disease may require sustained monitoring even after symptoms improve. Photographs and clinical activity are more useful than an arbitrary package length.",
    recovery: "Recovery depends on the chosen intervention. Scalp injections may cause brief soreness; biopsy requires local wound care. Oral treatments can need laboratory monitoring rather than physical downtime. Follow medication and hair-care instructions, and report new symptoms instead of waiting for the next cosmetic procedure.",
    results: "Some non-scarring conditions can regrow hair, but the course is variable. For established scarring, preserving remaining follicles and stopping progression may be the main success; destroyed follicles cannot be reliably regenerated. Early diagnosis improves the opportunity to intervene before extensive permanent loss develops.",
    risks: "Rapidly extending patches, scalp tenderness, burning, pustules or loss of eyebrows warrant prompt examination. Anti-inflammatory and immune-targeted medicines have treatment-specific risks and screening requirements. Cosmetic injections, oils or supplements can delay appropriate care if used as substitutes for investigating an active scalp disorder.",
    alternatives: ["hair-fall-consultation", "pattern-hair-loss-treatment", "dandruff-and-scalp-treatment"],
    faqs: [
      { question: "Is alopecia areata the same as scarring alopecia?", answer: "No. Alopecia areata is usually non-scarring; scarring disorders can destroy follicles. They may look similar early and require different treatment goals." },
      { question: "Can injections regrow hair on a shiny bald patch?", answer: "Not reliably if follicles have already been destroyed. Examination, and sometimes biopsy, is needed before making a regrowth claim." },
      { question: "Should I wait if a bald patch is painless?", answer: "Pain is not required for an important hair-loss disorder. New or enlarging patches should be assessed, particularly when eyebrows, nails or other scalp areas are affected." }
    ],
    sources: [source("American Academy of Dermatology: alopecia areata diagnosis and treatment", "https://www.aad.org/public/diseases/hair-loss/types/alopecia/treatment"), source("American Academy of Dermatology: central centrifugal cicatricial alopecia treatment", "https://www.aad.org/public/diseases/hair-loss/types/ccca/treatment")]
  },
  "dandruff-and-scalp-treatment": {
    summary: "Dandruff produces scalp flakes and may cause itching. Seborrhoeic dermatitis can add inflammation and greasy or yellowish scale, sometimes affecting the face and ears as well. Similar symptoms can result from psoriasis, eczema, contact reactions or a scalp infection. Treatment therefore combines appropriate cleansing and selected medicines with a check of the underlying cause, especially when symptoms are persistent, painful or associated with hair loss.",
    goodFor: ["Recurrent flakes or scalp itching", "Greasy scale with redness or irritation", "Symptoms persisting despite suitable shampoo use"],
    assessment: "The consultation reviews the scalp, other affected areas, hair products, washing practices and previous treatments. Thick plaques, broken hairs, patchy loss or pustules may suggest a diagnosis beyond uncomplicated dandruff. Testing is not routine for every person, but may be useful if infection or another disorder is suspected.",
    options: [
      { name: "Medicated cleansing", detail: "An antifungal or other appropriate anti-dandruff shampoo is selected for the scalp and hair type. Contact time and frequency follow the product and clinician's instructions." },
      { name: "Inflammation control", detail: "A short, supervised anti-inflammatory treatment may be needed for an inflamed flare. Prolonged unsupervised steroid use is not a maintenance strategy." },
      { name: "Maintenance and product review", detail: "Once symptoms settle, an intermittent maintenance routine and gentler hair products may help reduce recurrence. The plan should also fit practical hair-care needs." }
    ],
    course: "A flare is generally reviewed over weeks rather than a course of cosmetic sessions. Seborrhoeic dermatitis commonly returns, so maintenance can be more important than repeating short bursts of treatment. Persistent symptoms despite correct use should trigger reassessment of the diagnosis and routine, not indefinite escalation of shampoo strength.",
    recovery: "Most scalp care has no procedural downtime. Medicated products can cause dryness, irritation or changes in hair feel. Avoid scratching or removing adherent scale aggressively. Follow the prescribed wash and application instructions, and report worsening burning or a new rash after introducing a product.",
    results: "The aims are less itch, scale and inflammation and a manageable maintenance routine. A permanent cure cannot be promised for recurrent seborrhoeic dermatitis. Reduced scratching may improve comfort and breakage, but treating dandruff does not automatically reverse unrelated pattern hair loss.",
    risks: "Seek review for pus, severe pain, spreading redness or patchy hair loss. A scalp fungal infection can require a different treatment pathway. Sharing products or repeatedly applying potent steroid mixtures without diagnosis may obscure the problem; children's scalp symptoms should not be treated as adult dandruff by default.",
    alternatives: ["psoriasis-treatment", "eczema-treatment", "fungal-infection-treatment"],
    faqs: [
      { question: "Does dandruff mean I do not wash enough?", answer: "Not necessarily. Scalp oil, yeast-related inflammation, barrier sensitivity and other conditions can contribute. The right wash routine depends on the diagnosis and hair type." },
      { question: "Why does dandruff return after treatment?", answer: "Seborrhoeic dermatitis often has a recurring course. Symptoms may improve during treatment and return without an appropriate maintenance plan." },
      { question: "Will anti-dandruff shampoo treat every flaky scalp?", answer: "No. Psoriasis, eczema, contact allergy and scalp infections can resemble dandruff. Persistent inflammation, sores or patchy hair loss need examination." }
    ],
    sources: [source("American Academy of Dermatology: treating dandruff", "https://www.aad.org/public/everyday-care/hair-scalp-care/scalp/treat-dandruff"), source("American Academy of Dermatology: seborrheic dermatitis treatment", "https://www.aad.org/public/diseases/a-z/seborrheic-dermatitis-treatment"), source("British Association of Dermatologists: seborrhoeic dermatitis", "https://www.bad.org.uk/pils/seborrhoeic-dermatitis")]
  },
  "prp-hair-treatment": {
    summary: "PRP hair treatment uses platelet-rich plasma prepared from a person's blood and injected into selected scalp areas. Controlled studies suggest that it can improve hair-density measures in some patients with pattern hair loss, but protocols and responses vary. PRP is best discussed as a diagnosis-dependent option or adjunct, rather than a universal treatment for shedding, autoimmune alopecia, an inflamed scalp or established baldness.",
    goodFor: ["Selected patients with confirmed pattern thinning", "People considering an adjunct to medical treatment", "Scalp areas with potentially responsive follicles"],
    assessment: "Before considering PRP, the dermatologist establishes the cause and stage of loss and reviews scalp health, medication use and factors affecting blood sampling or healing. Discuss bleeding or platelet disorders, anticoagulants and previous injection reactions. Baseline photographs help judge whether any improvement exceeds normal variation in styling or lighting.",
    options: [
      { name: "PRP with a core hair-loss plan", detail: "An agreed medical regimen may continue alongside PRP when appropriate. Combination treatment should have a clear rationale rather than being added automatically." },
      { name: "PRP preparation and delivery", detail: "Platelet concentration, processing and injection schedules differ between systems. The details of the actual preparation matter when interpreting published results." },
      { name: "Observation or another approach", detail: "An injection is optional. Monitoring, medicines, light devices or cosmetic coverage may better fit the diagnosis, evidence, budget and preferences." }
    ],
    course: "An initial series followed by reassessment is common, but no single schedule is established for everyone. One placebo-controlled trial used three treatments at monthly intervals; this is a study example, not a prescription. Maintenance should depend on response and the ongoing hair-loss plan rather than a fixed lifetime package.",
    recovery: "Scalp tenderness, small swelling points, bruising or a headache can occur after injections. The clinic should explain washing, exercise and product-use instructions for the chosen technique. Increasing pain, discharge or persistent swelling warrants review. Do not alter blood-thinning medicines without the prescribing clinician's advice.",
    results: "Some patients notice reduced shedding or better density over subsequent months; others obtain little visible change. Trial averages cannot predict an individual's response. PRP does not create an unlimited supply of new follicles or reliably restore a long-standing bare scalp, and continuing pattern loss may still require medical control.",
    risks: "Using your own blood does not make the procedure risk-free. Injection discomfort, bleeding and infection are possible, and sterile preparation is essential. Evidence from small trials is encouraging but preparation methods differ, so claims of guaranteed regrowth or superiority over every alternative are not justified.",
    alternatives: ["pattern-hair-loss-treatment", "gfc-hair-treatment", "low-level-light-therapy"],
    faqs: [
      { question: "Is PRP a stem-cell treatment?", answer: "No. Standard PRP is an autologous platelet-containing blood preparation. It should not be described as a follicle transplant or stem-cell treatment." },
      { question: "How soon can I judge PRP results?", answer: "Judge progress over months using comparable photographs and clinical examination. Early scalp swelling or a different hairstyle is not evidence of hair regrowth." },
      { question: "Is PRP enough for every kind of hair fall?", answer: "No. Temporary shedding, pattern loss, alopecia areata and scarring disorders require different assessment and treatment. An injection cannot replace diagnosis." }
    ],
    sources: [source("Gentile and colleagues: randomized placebo-controlled PRP hair-regrowth trial", "https://pubmed.ncbi.nlm.nih.gov/26400925/"), source("Alves and Grimalt: randomized double-blind half-head PRP study", "https://pubmed.ncbi.nlm.nih.gov/27035501/")]
  },
  "gfc-hair-treatment": {
    summary: "GFC stands for growth factor concentrate: an autologous preparation intended to concentrate platelet-derived signalling factors from a blood sample. It is discussed for selected hair-loss patterns, but GFC products and processing methods are not identical. Published hair studies include small and uncontrolled reports. A GFC label alone therefore does not establish predictable regrowth, a universally optimal treatment schedule or superiority to PRP and established medical options.",
    goodFor: ["Selected pattern-loss cases after clinical assessment", "Patients comparing autologous injection options", "An adjunct discussion with realistic evidence expectations"],
    assessment: "Confirm the diagnosis before comparing GFC packages. The consultation should review miniaturisation, active scalp disease, baseline photographs, medication use and any condition affecting blood sampling or injections. Ask which processing system will be used and whether the evidence cited actually studies that preparation rather than a different platelet product.",
    options: [
      { name: "Product-specific GFC discussion", detail: "The blood-processing method, final preparation and injection protocol should be explained. Similar names such as GFC and concentrated growth factors do not ensure equivalent products." },
      { name: "Medical treatment with selected adjuncts", detail: "When pattern hair loss is present, established medical options may remain central. An injection should have a defined purpose within that plan." },
      { name: "Comparison with PRP", detail: "PRP has a broader clinical literature, while GFC evidence is more limited. The choice should consider the actual evidence, practical burden and uncertainties rather than marketing terminology." }
    ],
    course: "There is no universally validated GFC session count for every patient. Small studies use differing methods and follow-up periods, so their schedules should not be copied into a guaranteed package. Agree on a limited initial plan, the timing of photographic review and what would justify further treatment.",
    recovery: "A blood draw and scalp injections can cause soreness, bruising or temporary swelling. Follow the preparation-specific aftercare advice and report worsening pain, redness, discharge or fever. Being prepared from your own blood does not remove the need for sterile handling or appropriate medical screening.",
    results: "Improved density or reduced shedding has been reported, but the scale and durability of benefit remain uncertain across preparations. Responses should be reviewed alongside other ongoing treatments. GFC cannot be expected to restore destroyed follicles or reliably reverse extensive long-standing baldness.",
    risks: "Potential harms include injection pain, bleeding, infection and treatment without meaningful benefit. Evidence from a small uncontrolled study cannot separate the preparation's effect from concurrent care or natural variation. Avoid claims that GFC is universally safer, faster or more effective than PRP without reliable comparative data for the actual product.",
    alternatives: ["prp-hair-treatment", "pattern-hair-loss-treatment", "hair-fall-consultation"],
    faqs: [
      { question: "Is every GFC preparation the same?", answer: "No. Processing systems and final products differ. Evidence for one preparation should not automatically be applied to every service carrying the GFC name." },
      { question: "Is GFC proven better than PRP?", answer: "A general superiority claim is not established by the available limited, preparation-specific literature. A fair comparison should explain evidence quality and the actual products being compared." },
      { question: "Does GFC replace a diagnosis of hair loss?", answer: "No. Injections may be inappropriate when shedding reflects a temporary trigger or when an inflammatory scalp disorder needs a different treatment." }
    ],
    sources: [source("Bhargava and colleagues: small growth-factor concentrate hair-loss report", "https://pubmed.ncbi.nlm.nih.gov/39070330/"), source("Cao and colleagues: retrospective concentrated-growth-factor study", "https://pubmed.ncbi.nlm.nih.gov/39169643/")]
  },
  "qr678-hair-treatment": {
    summary: "QR678 and QR678 Neo are proprietary hair-growth-factor formulations administered through scalp injections. Published studies have reported improvements in selected pattern-hair-loss populations, including a comparative trial and an open-label multicentre study. These reports do not establish a guaranteed response or universal superiority over established care. The exact formulation, diagnosis and quality of supporting evidence should be discussed before choosing an injection programme.",
    goodFor: ["A product-specific discussion after diagnosis", "Selected pattern-loss patients considering adjuncts", "People who understand the limits of comparative evidence"],
    assessment: "The consultation should confirm the type and extent of hair loss, scalp inflammation, current medicines and previous response. Discuss the actual product, ingredients, provenance and relevant contraindications. Photos and a written follow-up plan help separate a treatment effect from hairstyle changes or simultaneous medical treatment.",
    options: [
      { name: "Formulation-specific injections", detail: "Different formulations should not be treated as interchangeable. Ask what is being injected and which published evidence concerns that exact preparation." },
      { name: "Established medical management", detail: "Evidence-based treatment for a confirmed diagnosis remains an alternative or companion approach. The decision should account for adherence, tolerability and long-term maintenance." },
      { name: "Other procedural options", detail: "PRP or other adjuncts can be compared on evidence, invasiveness and treatment burden. A proprietary name does not itself establish that an intervention is the best choice." }
    ],
    course: "Published protocols vary and should not be presented as a universally validated course. Agree on the initial number of visits only after assessment, with a defined outcome review before further injections. Ask which treatments will continue alongside the injections and how their contributions to any response will be judged.",
    recovery: "Scalp injections can produce discomfort, transient bumps, tenderness or bruising. Preparation and aftercare depend on the actual product and technique. Report persistent swelling, increasing pain, spreading redness or discharge. A non-surgical description does not mean that recovery and adverse effects can be ignored.",
    results: "Some study participants showed changes in hair counts or photographic assessments. Study results are not personal guarantees, and long-term durability and comparative benefit need cautious interpretation. No injection should be expected to recreate follicles already lost to scarring or restore every advanced bald area.",
    risks: "Potential adverse effects depend on the formulation and include injection-related bleeding, infection or a product reaction. The literature includes proprietary-treatment studies and open-label designs, which can limit certainty. Regulatory or patent terminology must not be used as proof of a particular clinical outcome or of approval in every jurisdiction.",
    alternatives: ["pattern-hair-loss-treatment", "prp-hair-treatment", "gfc-hair-treatment"],
    faqs: [
      { question: "Is QR678 the same as PRP?", answer: "No. PRP is prepared from the patient's blood; QR678 is a proprietary formulation. Their composition, preparation and supporting studies differ." },
      { question: "Does a comparative study prove it is best for everyone?", answer: "No. Study design, population, concurrent treatments and follow-up matter. A result in one study cannot establish universal superiority for all causes and stages of hair loss." },
      { question: "Can QR678 treat every kind of alopecia?", answer: "Evidence in one hair-loss category should not be extrapolated to another. Scarring disorders, autoimmune patches and temporary shedding need their own diagnosis-led plans." }
    ],
    sources: [source("Kapoor and colleagues: randomized comparative QR678/PRP study", "https://onlinelibrary.wiley.com/doi/abs/10.1111/jocd.13398"), source("QR678 Neo: open-label, single-arm multicentre study", "https://onlinelibrary.wiley.com/doi/10.1111/jocd.14715")]
  },
  "scalp-microneedling": {
    summary: "Scalp microneedling creates controlled punctures using a medical needling device. Research has examined it mainly as an adjunct for pattern hair loss, often alongside topical treatment. It is not equivalent to transplanting hair or correcting every cause of shedding. Needle depth, interval and companion products affect both risk and interpretation of results; professional assessment should precede any plan, particularly when the scalp is inflamed or the diagnosis is uncertain.",
    goodFor: ["Selected pattern hair loss as an adjunct", "Patients able to follow scalp aftercare", "A discussion of benefits versus medical treatment alone"],
    assessment: "The dermatologist checks the diagnosis, scalp inflammation or infection, bleeding history and previous healing. Review all topical products and medicines, including anticoagulants and potential irritants. Microneedling over an undiagnosed painful or scarring condition can delay the treatment that is actually needed.",
    options: [
      { name: "Needling alongside medical treatment", detail: "A pilot trial compared microneedling plus minoxidil with minoxidil alone. Its findings support further evaluation of combination care, not automatic use in every patient." },
      { name: "Technique and timing", detail: "Device selection, sterile single-use components and treatment intensity require professional judgment. Published schedules differ, so a home roller is not a direct substitute for a studied clinical protocol." },
      { name: "A non-procedural plan", detail: "Medical treatment alone or monitoring may suit some patients better. The added cost, discomfort and practical requirements should be weighed against the likely incremental benefit." }
    ],
    course: "Studies use varying intervals and durations; a universally optimal schedule is not established. Agree on an initial course and a review over subsequent months rather than expecting an immediate change in density. Instructions for restarting topical medicines are important because needling changes the skin barrier.",
    recovery: "Temporary redness, soreness, pinpoint bleeding and crusting may occur. Follow the clinician's washing and product-restart instructions; do not apply unapproved serums into freshly needled skin. Avoid picking at the scalp. Increasing pain, spreading redness, discharge or delayed healing should be assessed.",
    results: "Some trials report improved hair-growth measures with combination treatment, but protocols and populations differ. Results take time and may be influenced by the accompanying medicine. Needling cannot reliably regenerate scarred follicles, and it should not be offered as a guaranteed cure for baldness.",
    risks: "Risks include infection, pigment change, scarring and worsening irritation, particularly with inappropriate depth or contaminated devices. Device clearance for a skin indication does not establish clearance for treating hair loss. In the United States, FDA-cleared microneedling indications do not include hair loss; local product and indication requirements must be checked separately.",
    alternatives: ["pattern-hair-loss-treatment", "prp-hair-treatment", "low-level-light-therapy"],
    faqs: [
      { question: "Can I copy a clinic protocol with a home roller?", answer: "No. Device depth, hygiene and aftercare affect safety. Reusing or sharing a needling device increases avoidable risks and is not equivalent to a clinical protocol." },
      { question: "Should minoxidil be applied immediately afterward?", answer: "Do not assume that it should. Needling changes skin permeability; timing of topical medicines must follow the treating clinician's instructions." },
      { question: "Is scalp microneedling the same as MNRF?", answer: "No. Conventional microneedling uses needles; radiofrequency microneedling adds energy delivery. Evidence and risks for the two techniques should not be treated as identical." }
    ],
    sources: [source("Dhurat and colleagues: randomized evaluator-blinded microneedling pilot trial", "https://pubmed.ncbi.nlm.nih.gov/23960389/"), source("FDA: microneedling benefits, risks and safety", "https://www.fda.gov/consumers/consumer-updates/microneedling-devices-getting-point-benefits-risks-and-safety")]
  },
  "low-level-light-therapy": {
    summary: "Low-level light therapy, also called photobiomodulation, uses selected red-light laser or LED devices to support hair growth in suitable pattern-hair-loss cases. It is different from the hair-removal lasers used to reduce unwanted hair. Sham-controlled trials of particular devices have shown improvements in hair-density measures, but those results cannot automatically be extended to every cap, comb or light sold for the scalp.",
    goodFor: ["Selected male or female pattern hair loss", "People considering a non-injection adjunct", "Patients able to follow a device-specific routine"],
    assessment: "Confirm that the thinning is compatible with the evidence for the proposed device. The consultation should review the model, intended use, treatment area, scalp health, photosensitivity and relevant medicines. Ask whether the evidence and any regulatory clearance relate to the exact device, not merely to red light as a broad category.",
    options: [
      { name: "Device-specific photobiomodulation", detail: "Wavelength, light output, coverage and use schedule differ between products. A studied laser comb and an unstudied cosmetic LED device are not interchangeable." },
      { name: "Combined management", detail: "Light therapy may be considered alongside an appropriate medical plan. Its practical advantage is avoiding injections, but regular use and ongoing reassessment are still necessary." },
      { name: "Medical care or another adjunct", detail: "Medication, PRP or camouflage may better suit the diagnosis or priorities. A device should earn a place in the plan through evidence and practical fit." }
    ],
    course: "Treatment generally requires repeated use over months according to the selected device's instructions. Trials have assessed outcomes around four to six months. This is not a one-session scalp procedure; missed use and inconsistent coverage complicate assessment. Long-term maintenance requirements should be discussed rather than assumed from short-term trial results.",
    recovery: "There is usually no needling or wound recovery. Follow the manufacturer's instructions, including eye-safety precautions, and report scalp discomfort or irritation. Do not increase exposure time in the hope of faster growth. A product causing pain, excessive heat or a scalp reaction should be reassessed.",
    results: "Improvements in terminal-hair counts have been reported with specific devices, but visible fullness and personal satisfaction vary. Treatment cannot promise a new hairline or complete reversal of advanced baldness. Evidence about long-term durability and optimal maintenance is less certain than short-term density measurements.",
    risks: "Risks and exclusions depend on the actual device and exposure. Photosensitivity, relevant medicines and eye protection need review. Regulatory clearance is device- and indication-specific; it does not establish guaranteed effectiveness or superiority to medicines. Avoid substituting a consumer light product for assessment of an inflamed or rapidly changing scalp.",
    alternatives: ["pattern-hair-loss-treatment", "prp-hair-treatment", "hair-fall-consultation"],
    faqs: [
      { question: "Is this the same laser used for hair removal?", answer: "No. Hair-removal systems target unwanted hair with a different treatment objective and energy delivery. Devices must not be substituted based on the word laser alone." },
      { question: "Will any red-light cap work?", answer: "Not necessarily. The strongest claims should concern a specific studied device and its intended use. Colour alone does not establish adequate dose, coverage or effectiveness." },
      { question: "Can I stop once density improves?", answer: "Maintenance needs vary and long-term evidence is less complete. Discuss a review plan; do not assume that a short course permanently removes the tendency to pattern hair loss." }
    ],
    sources: [source("Jimenez and colleagues: multicentre randomized sham-device controlled trial", "https://pubmed.ncbi.nlm.nih.gov/24474647/"), source("Lanzafame and colleagues: red-light laser and LED trial in women", "https://pubmed.ncbi.nlm.nih.gov/25124964/")]
  },
  "hair-botox": {
    summary: "Hair Botox is a marketing name for a cosmetic conditioning or smoothing service, not a standardised medical treatment. It generally refers to improving the feel, shine or manageability of existing hair shafts; it is not the same as botulinum-toxin injections. Ingredients and use of heat vary between products. It should not be presented as treatment for follicle miniaturisation, autoimmune alopecia or another medical cause of hair loss.",
    goodFor: ["A cosmetic discussion about dry or rough hair shafts", "Frizz or manageability concerns after product review", "People who understand that conditioning does not regrow follicles"],
    assessment: "First distinguish shaft breakage and cosmetic dryness from true shedding or reduced follicular density. Review bleaching, colouring, straightening, heat use, scalp reactions and the ingredients of the proposed product. Persistent thinning, an inflamed scalp or unexplained breakage needs medical assessment before adding another chemical or heat-based service.",
    options: [
      { name: "Conditioning and gentler care", detail: "Appropriate conditioner, less friction and reduced heat exposure may improve manageability while limiting further damage. This is separate from treating a scalp or follicle disorder." },
      { name: "A product-specific cosmetic service", detail: "Ask for the ingredient list, expected temporary effect, need for heat and compatibility with prior chemical treatments. The same marketing name can describe different formulations." },
      { name: "Investigation of hair loss", detail: "If the concern is widening part, patches or persistent shedding, a hair-loss consultation is more relevant than a smoothing treatment." }
    ],
    course: "There is no evidence-based medical session count for Hair Botox because it is not one standardised intervention. Cosmetic effects and repeat-use advice depend on the product and hair-care routine. More frequent chemical processing or heat is not automatically better, particularly when the hair is already fragile.",
    recovery: "Follow the actual product's washing and styling instructions. Avoid further irritation if the scalp feels sore. Burning, eye irritation, cough or breathing symptoms during a service should prompt stopping exposure and appropriate assessment. A smooth finish does not prove that the treatment was harmless to the hair shaft.",
    results: "Hair may feel softer or appear smoother temporarily, depending on the formulation and baseline damage. Conditioning does not permanently repair every damaged shaft, create follicles or increase the number of growing hairs. Reduced visible frizz and medical regrowth are different outcomes and should be assessed separately.",
    risks: "Possible problems include irritation, contact allergy, heat damage and additional breakage. Some smoothing products can release formaldehyde when heated, but this cannot be assumed for every product sold as Hair Botox. Ingredient review and ventilation matter; a 'formaldehyde-free' marketing claim should not replace checking the actual formulation and safety information.",
    alternatives: ["hair-fall-consultation", "pattern-hair-loss-treatment", "dandruff-and-scalp-treatment"],
    faqs: [
      { question: "Does Hair Botox contain botulinum toxin?", answer: "The usual cosmetic use of the term does not mean botulinum-toxin injection. Ask what the actual product contains rather than inferring its ingredients from the name." },
      { question: "Will smoothing make my hair grow thicker?", answer: "A shaft coating can change feel and appearance without increasing follicular density. Thinning and shedding require a separate explanation and, when appropriate, medical treatment." },
      { question: "Is every Hair Botox product formaldehyde-free?", answer: "No conclusion can be made from the service name alone. Formulations differ, and some hair-smoothing products release formaldehyde during heating. Review ingredients and product safety information." }
    ],
    sources: [source("American Academy of Dermatology: preventing hair damage", "https://www.aad.org/public/diseases/hair-loss/insider/stop-damage"), source("FDA: formaldehyde in hair-smoothing products", "https://www.fda.gov/consumers/consumer-updates/formaldehyde-hair-smoothing-products-what-you-should-know")]
  }
};
