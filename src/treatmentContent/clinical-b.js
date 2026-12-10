// Patient education. Treatment suitability and local availability require clinical assessment.
export const clinicalB = {
  "vitiligo-treatment": {
    summary: "Vitiligo causes patches of pigment loss when the skin’s pigment-producing cells are lost. Treatment may aim to slow activity, restore some colour or make patches less noticeable. The right approach depends on whether patches are spreading, their location and your priorities. Not every pale patch is vitiligo, and choosing observation or camouflage after assessment is also reasonable.",
    goodFor: ["New or enlarging white patches needing diagnosis", "Established vitiligo with questions about repigmentation", "Review of sun protection, camouflage and treatment tolerance"],
    assessment: "The consultation examines patch borders, distribution, hair colour and recent change; a Wood’s lamp may clarify pigment loss. Your clinician reviews family history, previous treatment and symptoms suggesting associated autoimmune illness. Blood tests are selected when the history warrants them. Photographs can help distinguish stable disease from ongoing spread at follow-up.",
    options: [
      { name: "Topical treatment", detail: "Prescription anti-inflammatory creams or ointments may help selected patches. Choice and review frequency depend on age, body site and the medicine’s safety profile." },
      { name: "Supervised light treatment", detail: "Narrowband UVB or targeted light can be considered for appropriate disease patterns. This requires a monitored course, rather than deliberate tanning or unsupervised sun exposure." },
      { name: "Camouflage or specialist procedures", detail: "Colour-matched camouflage can reduce contrast immediately. Surgery is reserved for carefully selected stable disease and may require specialist referral; it does not suit actively spreading vitiligo." }
    ],
    course: "Response is judged over months, with reassessment of disease activity and photographs rather than a promised number of visits. Phototherapy schedules, if appropriate, are individualized. Treatment may need adjustment or maintenance, and stopping a treatment should be discussed if there is no useful response or unacceptable irritation.",
    recovery: "Most topical plans do not need time away from normal activities. Irritation may require adjustment. Light treatment can cause redness or tenderness, so sun protection and the prescribed exposure schedule matter. Recovery after any surgical approach is discussed separately.",
    results: "Some people regain useful pigment; others respond incompletely. Facial patches often respond better than fingers, toes or lips. Restored colour may not persist, and new patches can develop. Progress should include comfort and confidence, not only the amount of repigmentation.",
    risks: "Risks depend on treatment: inappropriate steroid use may thin skin, other topical medicines may sting, and excessive UV exposure can burn. Pigment-poor skin needs protection from sunburn. Discuss pregnancy, childhood treatment and associated symptoms before starting; unfamiliar lightening products are not substitutes for diagnosis.",
    alternatives: ["pigmentation-treatment", "fungal-infection-treatment"],
    faqs: [
      { question: "Can someone catch vitiligo from me?", answer: "No. Vitiligo is not an infection and does not spread through touching or sharing everyday spaces." },
      { question: "Does every white patch need treatment?", answer: "No. First confirm the cause. For diagnosed vitiligo, observation, sun protection or camouflage may match your preferences better than active repigmentation treatment." },
      { question: "Will treatment permanently match my original colour?", answer: "That cannot be guaranteed. The degree, speed and durability of colour return vary, and follow-up may be needed after improvement." }
    ],
    sources: [
      { label: "NHS: vitiligo treatment", url: "https://www.nhs.uk/conditions/vitiligo/treatment/" },
      { label: "DermNet: vitiligo", url: "https://dermnetnz.org/topics/vitiligo" },
      { label: "American Academy of Dermatology: vitiligo diagnosis and treatment", url: "https://www.aad.org/public/diseases/a-z/vitiligo-treatment" }
    ]
  },
  "fungal-infection-treatment": {
    summary: "Fungal infections can affect the body, groin, feet, scalp or nails, but these sites do not all need the same treatment. An itchy circular rash is one possibility; eczema and other conditions can look similar. Care combines confirmation of the diagnosis, a suitable antifungal plan and attention to sources of reinfection. Recurrent disease needs review rather than repeated unsupervised cream changes.",
    goodFor: ["Itchy, scaling rashes suspected to be ringworm", "Scalp or nail changes needing a confirmed diagnosis", "Persistent or returning infection after previous treatment"],
    assessment: "Examination considers the rash edge, affected sites, scalp and nails, household exposure and previous creams. Bring product names, particularly combination creams. Skin scrapings, microscopy or culture may help when the diagnosis is uncertain or treatment has failed. Medicines, diabetes, immune conditions and pregnancy can influence which treatment is appropriate and what monitoring is needed.",
    options: [
      { name: "Localized skin infection", detail: "A topical antifungal may suit limited disease. Use the prescribed product over the specified area and duration, rather than stopping solely because itching improves." },
      { name: "Scalp, nail or extensive disease", detail: "Oral treatment may be required, particularly for scalp infection or extensive, resistant disease. Selection requires attention to interactions, underlying health and, when indicated, laboratory monitoring." },
      { name: "Reinfection prevention", detail: "Keep affected areas dry, change damp clothing and avoid sharing towels or combs. Symptomatic household contacts and possible animal sources need appropriate assessment, not automatic treatment of everyone." }
    ],
    course: "Duration depends on the organism, body site and response; nail recovery is much slower than improvement in a superficial body rash. Persistent symptoms need reassessment for incorrect diagnosis, reinfection or resistance. There is no standard session package, and changing or extending oral medicine requires clinician advice.",
    recovery: "Ordinary treatment usually has no procedural downtime. Reduce friction and prolonged dampness while the skin settles. Follow advice about contact sports or sharing facilities. Avoid scratching, and seek review for increasing pain, warmth, pus or fever rather than assuming these are normal healing.",
    results: "Appropriate treatment can clear infection, although reinfection is possible. Residual dark or pale marks may remain after the active rash resolves and do not necessarily mean live fungus persists. Nail appearance improves as healthier nail grows, rather than changing immediately.",
    risks: "Topical products can irritate, and oral antifungals can cause adverse effects or interact with other medicines. Steroid-containing combination creams may disguise and worsen dermatophyte infection when used inappropriately. Rapid spread, scalp inflammation, immune suppression or failure to improve merit prompt medical reassessment instead of self-escalating treatment.",
    alternatives: ["eczema-treatment", "psoriasis-treatment", "dandruff-and-scalp-treatment"],
    faqs: [
      { question: "Is ringworm actually a worm?", answer: "No. It is a fungal infection. Its common name describes the ring-like appearance some lesions develop, although not every infection forms a clear ring." },
      { question: "Why does the rash keep coming back?", answer: "Possible reasons include an untreated source, stopping too early, a different diagnosis or reduced treatment susceptibility. Examination and sometimes testing help decide the next step." },
      { question: "Can I use my previous steroid mix again?", answer: "Show the exact product to your clinician first. A temporarily quieter rash does not prove that a steroid-containing cream has treated the infection." }
    ],
    sources: [
      { label: "NHS: ringworm", url: "https://www.nhs.uk/conditions/ringworm/" },
      { label: "DermNet: tinea corporis", url: "https://dermnetnz.org/topics/tinea-corporis" },
      { label: "DermNet: steroid-modified fungal infection", url: "https://dermnetnz.org/topics/tinea-incognito" },
      { label: "American Academy of Dermatology: ringworm diagnosis and treatment", url: "https://www.aad.org/public/diseases/a-z/ringworm-treatment" }
    ]
  },
  "urticaria-and-skin-allergy-care": {
    summary: "Urticaria produces itchy, raised wheals that usually fade individually within a day while others appear elsewhere. Episodes lasting beyond six weeks are considered chronic. Hives are not always caused by a food allergy: spontaneous disease and physical triggers are common possibilities. Assessment separates ordinary hives from other rashes and identifies when swelling or associated symptoms require urgent care.",
    goodFor: ["Recurring wheals that change position during the day", "Persistent hives affecting sleep or everyday activities", "Suspected pressure, temperature or medicine-related reactions"],
    assessment: "Bring photographs and record how long each individual mark lasts, any swelling and the timing of medicines or suspected triggers. The clinician reviews infections, physical triggers and accompanying symptoms. Tests are guided by this pattern; broad allergy panels do not automatically explain chronic hives. Painful lesions persisting in one place or leaving bruises need a different assessment.",
    options: [
      { name: "Antihistamine-based control", detail: "A clinician may recommend a second-generation antihistamine and review control, sleep and adverse effects. Any adjustment should follow an individual plan rather than combining medicines independently." },
      { name: "Relevant trigger management", detail: "Avoidance is useful when a reproducible trigger is identified, such as pressure or cold. Keep a short symptom record; extensive food exclusion without a supporting history can create unnecessary restrictions." },
      { name: "Specialist escalation", detail: "Persistent symptoms despite an appropriate first-line plan may need specialist medicines and monitoring. Long-term oral steroids are generally unsuitable as routine maintenance for chronic urticaria." }
    ],
    course: "Short episodes may settle over days, whereas chronic disease can fluctuate over months or longer. Review considers symptom frequency and interference with life, not a fixed visit count. Continue or step down prescribed treatment according to control, and arrange review if the original pattern changes.",
    recovery: "There is usually no procedural downtime. Cooling the skin and reducing friction may ease discomfort. Some antihistamines cause drowsiness, so check how the chosen medicine affects driving or work. Persistent scratching or sleep disruption should be discussed rather than simply tolerated.",
    results: "Treatment aims to reduce itch, wheals and swelling while preserving normal activities. Good symptom control is possible even when no single trigger is identified. The underlying tendency may resolve over time, but its duration cannot be reliably predicted for an individual.",
    risks: "Breathing difficulty, tongue or throat swelling, trouble swallowing, faintness or collapse require immediate emergency care; do not wait for a routine clinic appointment. Medicines can have side effects, and swelling without wheals may have another cause. Review suspected medicine reactions before restarting the product, and avoid unsupervised dose changes.",
    alternatives: ["eczema-treatment", "fungal-infection-treatment"],
    faqs: [
      { question: "Should I stop many foods to find the cause?", answer: "Not routinely. A consistent reaction history is more useful than indiscriminate restriction, and chronic spontaneous hives often have no identifiable food trigger." },
      { question: "Why are my hives gone by the appointment?", answer: "Wheals can disappear quickly. Photographs and a record of each mark’s duration help your clinician recognize the pattern even when the skin looks clear." },
      { question: "Are hives with breathing difficulty just a skin problem?", answer: "No. This can signal a serious systemic reaction. Seek emergency help immediately rather than waiting to see whether the rash fades." }
    ],
    sources: [
      { label: "NHS: hives", url: "https://www.nhs.uk/conditions/hives/" },
      { label: "DermNet: chronic urticaria", url: "https://dermnetnz.org/topics/chronic-urticaria" },
      { label: "American Academy of Dermatology: hives diagnosis and treatment", url: "https://www.aad.org/public/diseases/a-z/hives-treatment" }
    ]
  },
  "wart-corn-skin-tag-and-mole-removal": {
    summary: "Warts, corns, skin tags and moles may all appear as skin growths, but they have different causes and need different decisions. Warts are viral, corns reflect pressure, tags are usually benign soft growths and moles contain pigment cells. The first step is identifying the lesion. A changing or suspicious mole needs diagnostic assessment before any cosmetic removal is considered.",
    goodFor: ["A persistent growth with an uncertain diagnosis", "A confirmed benign lesion catching, rubbing or hurting", "A wart or corn that has not responded to appropriate care"],
    assessment: "The clinician reviews duration, change, pain, bleeding and previous treatment, then examines the lesion, sometimes with dermoscopy. A new or changing pigmented lesion, irregular border, multiple colours, unexplained bleeding or a non-healing sore may require biopsy or referral. Tell the clinician about diabetes, poor circulation, medicines and unusual scarring before a removal method is selected.",
    options: [
      { name: "Wart-directed treatment", detail: "Observation, topical treatment or freezing may be appropriate after diagnosis. Repeat treatment is sometimes needed, and apparent removal does not guarantee the viral wart will never return." },
      { name: "Corn and pressure care", detail: "Pressure relief, footwear changes and appropriate reduction of thickened skin address the cause. Removing the visible corn without changing repeated pressure can lead to recurrence." },
      { name: "Tag or mole procedure", detail: "Selected benign tags may be snipped or treated with another suitable method. A mole may require shave or excision with tissue examination; suspicious lesions should not simply be destroyed cosmetically." }
    ],
    course: "Some small lesions may be treated in a single procedure, while warts can need repeated review. The number of lesions, diagnosis, location and healing risk determine whether treatment is staged. Observation remains reasonable for harmless, symptom-free growths; removal is not automatically medically necessary.",
    recovery: "Depending on the method, expect tenderness, crusting, a blister or a stitched wound. Follow dressing advice and avoid picking. Activities that rub the site may need modification. Seek review for persistent bleeding, spreading redness, discharge or increasing pain during healing.",
    results: "The aim may be relief of friction, removal of a selected lesion or obtaining a diagnosis. A scar or colour change can remain. Corns and warts can recur for different reasons, and new skin tags or moles may appear elsewhere.",
    risks: "Removal can cause bleeding, infection, pigment change, scarring or incomplete clearance. Home cutting, tying or acid application can injure skin and delay diagnosis. People with diabetes, poor circulation or altered sensation should not self-treat foot lesions with corrosive products. Clinical examination takes priority when a lesion looks suspicious.",
    alternatives: ["cyst-excision", "milia-and-comedone-extraction"],
    faqs: [
      { question: "Can every mole be removed with a cosmetic device?", answer: "No. Examination may show that a tissue sample is needed. Destroying a suspicious mole can prevent adequate assessment of its cells." },
      { question: "Why does my corn return after removal?", answer: "Repeated pressure or friction may still be present. Footwear, padding or another pressure-related problem may need attention alongside treatment of thickened skin." },
      { question: "Do all skin tags need removal?", answer: "No. A confirmed harmless tag can usually be left alone. A lesion that changes or bleeds needs reassessment rather than being assumed to be a tag." }
    ],
    sources: [
      { label: "NHS: warts and verrucas", url: "https://www.nhs.uk/conditions/warts-and-verrucas/" },
      { label: "NHS: corns and calluses", url: "https://www.nhs.uk/conditions/corns-and-calluses/" },
      { label: "NHS: skin tags", url: "https://www.nhs.uk/conditions/skin-tags/" },
      { label: "NHS: moles", url: "https://www.nhs.uk/conditions/moles/" }
    ]
  },
  "cyst-excision": {
    summary: "Cyst excision removes a suitable skin cyst and its lining through a small operation, usually with local anaesthetic. Epidermoid cysts contain keratin; scalp lumps may be pilar cysts. Not every lump is a cyst, and uncomplicated cysts can often be observed. Removal may be considered when a confirmed lesion repeatedly inflames, catches or interferes with daily life.",
    goodFor: ["A persistent lump needing a confirmed diagnosis", "A suitable cyst repeatedly catching or becoming inflamed", "A previously drained cyst that has returned"],
    assessment: "Examination assesses the lump’s depth, mobility, surface opening and whether it is inflamed. Discuss previous drainage, rapid growth, pain, bleeding and any uncertainty about the diagnosis. The clinician reviews blood-thinning medicines, diabetes, allergies and scar history. Atypical, deep, fixed or rapidly changing lumps may need further investigation or referral before a minor procedure is planned.",
    options: [
      { name: "Observation", detail: "A small, typical cyst that causes no trouble may be left alone. A review plan is useful if it grows, becomes painful or changes character." },
      { name: "Complete excision", detail: "For suitable lesions, the aim is to remove the cyst wall as well as its contents. The wound may need stitches, and the clinician discusses tissue examination and the likely scar." },
      { name: "Inflammation or infection management first", detail: "A very inflamed or infected cyst may need initial treatment or drainage before later excision. Emptying the contents can relieve symptoms but does not reliably remove the lining." }
    ],
    course: "A suitable cyst may be removed in one planned procedure, with subsequent wound review, stitch removal when needed and discussion of pathology. An inflamed lesion may require a staged plan instead. Appointment length and follow-up depend on the site, size and closure method rather than a standard session package.",
    recovery: "Expect a dressing and temporary tenderness or bruising. Keep the wound protected as instructed, and avoid movements that pull on stitches until cleared. Timing of bathing, exercise and stitch removal depends on the location. Scar appearance continues to change after initial healing.",
    results: "Removal can resolve the selected lump and its mechanical symptoms. Complete removal of the lining lowers recurrence risk, but recurrence remains possible, particularly after rupture. The procedure leaves a scar, and removing one cyst does not prevent unrelated cysts developing elsewhere.",
    risks: "Potential problems include bleeding, infection, wound separation, pigment change, an uncomfortable or raised scar and injury to nearby structures. Do not stop prescribed blood thinners independently. Increasing pain, spreading redness, pus, fever or bleeding that does not settle warrants prompt review. An unexpected tissue result may require further treatment.",
    alternatives: ["wart-corn-skin-tag-and-mole-removal", "acne-treatment"],
    faqs: [
      { question: "Is draining a cyst the same as removing it?", answer: "No. Drainage releases material, whereas excision aims to remove the cyst lining too. A remaining lining can produce another lump." },
      { question: "Can an inflamed cyst always be removed immediately?", answer: "Not always. Inflammation can make removal of the wall more difficult. Initial treatment followed by a later procedure may be safer or more effective." },
      { question: "Will cyst surgery leave no mark?", answer: "A scar is expected. Its length and final appearance depend on the lesion, site, closure and your healing response; a scar-free result cannot be promised." }
    ],
    sources: [
      { label: "NHS: skin cysts", url: "https://www.nhs.uk/conditions/skin-cyst/" },
      { label: "DermNet: epidermoid cyst", url: "https://dermnetnz.org/topics/epidermoid-cyst" },
      { label: "DermNet: risks and complications of skin surgery", url: "https://dermnetnz.org/topics/risks-and-complications-of-skin-surgery" }
    ]
  },
  "milia-and-comedone-extraction": {
    summary: "Milia and comedones can both look like small facial bumps, but they are different. Milia are tiny keratin-filled cysts beneath the surface; comedones are blocked follicles that form blackheads or whiteheads. Selected lesions can be extracted after examination. Extraction deals with existing bumps, while an appropriate skin-care or acne plan addresses ongoing blockage and the chance of new lesions.",
    goodFor: ["Persistent superficial white bumps needing identification", "Selected blackheads or whiteheads despite suitable skin care", "Advice on recurring congestion without repeated squeezing"],
    assessment: "The clinician distinguishes milia, comedones and other bumps, including lesions that should not be extracted. Examination also checks for inflammatory acne, irritation and the position of lesions near the eye. Discuss current products, recent peels, retinoids, previous scarring and pigment changes. Repeated crops or unusual lesions may need a broader diagnostic assessment before treatment.",
    options: [
      { name: "Observation for milia", detail: "Harmless milia do not always need intervention and may settle without treatment. Observation can be preferable to trauma, especially when the lesion is small or the skin is sensitive." },
      { name: "Controlled extraction", detail: "Selected milia may need a tiny sterile opening; suitable comedones are treated with appropriate instruments. The clinician decides which lesions can be removed without excessive pressure or injury." },
      { name: "Prevention and medical acne care", detail: "A suitable topical plan and non-comedogenic products may reduce new blockages. Extraction is an adjunct, not a replacement for treatment of inflamed, deep or widespread acne." }
    ],
    course: "One visit may address a few suitable lesions, while numerous or sensitive-area lesions may need staged care. There is no fixed extraction schedule. Follow-up is based on healing and whether new bumps form. Acne medicines often need weeks to months to show meaningful preventive benefit.",
    recovery: "Treated points may be red or crusted while healing. Use gentle cleansing and the advised moisturizer and sun protection. Avoid squeezing, scrubbing or applying irritating actives until cleared. Increasing redness, pain or discharge should be checked rather than treated with repeated extraction.",
    results: "Successful extraction removes the contents of selected lesions and can improve their appearance once redness settles. Other bumps may remain unsuitable for extraction. New milia or comedones can still form, and a more even surface does not mean the underlying acne tendency is cured.",
    risks: "Excessive pressure or unsterile instruments can cause inflammation, infection, dark marks and permanent scarring. Thin eyelid skin requires particular care; do not use a needle near the eye at home. An uncertain, changing or persistently bleeding bump needs diagnosis rather than cosmetic extraction, and procedural suitability varies with skin condition.",
    alternatives: ["acne-treatment", "chemical-peels", "cyst-excision"],
    faqs: [
      { question: "Are the dark dots in blackheads trapped dirt?", answer: "No. Their colour is not evidence of poor washing. Harsh scrubbing does not correct the underlying follicular blockage and can irritate the skin." },
      { question: "Can I pop a white milium like a spot?", answer: "A milium is enclosed beneath the skin and does not empty like an open pore. Repeated squeezing can injure surrounding skin; first confirm the diagnosis." },
      { question: "Will regular extractions stop acne permanently?", answer: "No. Existing lesions may be removed, but new blockages can develop. Recurring acne needs a preventive plan rather than extraction alone." }
    ],
    sources: [
      { label: "DermNet: milia", url: "https://dermnetnz.org/topics/milium" },
      { label: "DermNet: comedonal acne", url: "https://dermnetnz.org/topics/comedonal-acne" },
      { label: "American Academy of Dermatology: professional acne extraction", url: "https://www.aad.org/public/diseases/acne/skin-care/popping" },
      { label: "NHS: acne", url: "https://www.nhs.uk/conditions/acne/" }
    ]
  }
};
