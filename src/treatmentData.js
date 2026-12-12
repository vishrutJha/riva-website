const rawTreatmentCategories = [
  {
    slug: "clinical-dermatology",
    title: "Clinical dermatology",
    eyebrow: "Skin conditions",
    summary: "Diagnosis-led care for common, chronic and recurrent skin conditions, with treatment selected after clinical examination.",
    treatments: [
      { label: "Acne treatment", description: "Assessment and treatment plans for active acne, blocked pores, inflammation and recurring breakouts." },
      { label: "Acne-scar treatment", description: "A personalised, multimodal approach to acne scars: subcision, fractional CO2 laser, MNRF and microneedling, with selected adjuncts after dermatologist assessment." },
      { label: "Pigmentation treatment", description: "Evaluation of uneven tone and dark patches before selecting topical, procedural or laser-based options." },
      { label: "Melasma treatment", description: "Long-term management of hormonally and light-sensitive facial pigmentation with maintenance and sun-protection planning." },
      { label: "Eczema treatment", description: "Care for inflamed, itchy or recurrent dermatitis, including trigger review and skin-barrier management." },
      { label: "Psoriasis treatment", description: "Clinical assessment and ongoing control of scaly inflammatory plaques affecting skin, scalp or nails." },
      { label: "Vitiligo treatment", description: "Evaluation and treatment planning for areas of pigment loss, based on activity, extent and location." },
      { label: "Fungal infection treatment", description: "Diagnosis and prescription-based care for fungal infections of the skin, scalp, folds or nails." },
      { label: "Urticaria and skin allergy care", description: "Assessment of recurrent hives, itching and allergic skin reactions, including relevant trigger evaluation." },
      { label: "Wart, corn, skin-tag and mole removal", description: "Clinical review followed by suitable removal methods for selected benign skin growths." },
      { label: "Cyst excision", description: "Assessment and minor surgical removal of suitable skin cysts under local anaesthesia." },
      { label: "Milia and comedone extraction", description: "Controlled extraction of selected superficial keratin cysts and blocked pores after skin assessment." },
    ],
  },
  {
    slug: "hair-scalp",
    title: "Hair & scalp",
    eyebrow: "Hair health",
    summary: "Clinical assessment of hair fall and scalp concerns before procedural or maintenance treatment is recommended.",
    treatments: [
      { label: "Hair-fall consultation", description: "Evaluation of shedding pattern, scalp health, nutrition, hormones, medicines and family history before treatment." },
      { label: "Pattern hair-loss treatment", description: "Medical and procedural planning for androgenetic alopecia in women and men." },
      { label: "Alopecia treatment", description: "Diagnosis-led care for patchy, diffuse, scarring or autoimmune forms of hair loss." },
      { label: "Dandruff and scalp treatment", description: "Management of flaking, itching, oiliness and inflammatory scalp conditions." },
      { label: "PRP hair treatment", description: "Platelet-rich plasma prepared from the patient’s blood and injected into selected scalp areas to support suitable hair-loss plans." },
      { label: "GFC hair treatment", description: "Growth-factor concentrate treatment used as a non-surgical procedural option for selected hair-loss patterns." },
      { label: "QR678 hair treatment", description: "A proprietary hair-growth-factor formulation considered for suitable patients after evaluation." },
      { label: "Scalp microneedling", description: "Controlled scalp micro-injury used alone or with selected hair-loss protocols to support treatment response." },
      { label: "Low-level light therapy", description: "Non-invasive light-based support used within selected hair-growth and maintenance programmes." },
      { label: "Hair Botox", description: "A conditioning treatment intended to improve the appearance and manageability of dry or damaged hair shafts; it does not treat medical hair loss." },
    ],
  },
  {
    slug: "lasers-devices",
    title: "Lasers & devices",
    eyebrow: "Technology-assisted care",
    summary: "Device-based treatment plans chosen for skin type, concern, treatment area and realistic response expectations.",
    treatments: [
      { label: "Laser hair reduction", href: "/treatments/laser-hair-reduction", description: "Diode and alexandrite laser options for progressive reduction of suitable unwanted facial and body hair, selected for skin tone and hair type." },
      { label: "Laser tattoo removal", description: "Q-switched laser treatment to gradually fade suitable tattoo inks; colour, wavelength and skin assessment determine the plan." },
      { label: "Fractional CO2 laser resurfacing", description: "Fractional CO2 treatment for selected acne scars, textural irregularities and fine lines, with planned healing time." },
      { label: "Laser beard shaping", description: "Precise laser treatment along the beard borders to reduce unwanted growth and improve definition." },
      { label: "Pigmentation laser treatment", description: "Q-switch laser treatment for selected diagnosed pigment concerns, with wavelength and settings chosen for skin tone." },
      { label: "Carbon laser facial", description: "A laser-assisted facial procedure used for oiliness, congestion and temporary improvement in skin appearance." },
      { label: "Acne-scar resurfacing", description: "Energy-based collagen remodelling for selected textural acne scars, often combined with other scar procedures." },
      { label: "Erbium-glass laser", description: "Non-ablative fractional laser treatment used for selected scars, pores, texture and collagen-remodelling indications." },
      { label: "MNRF", description: "Microneedle radiofrequency treatment that delivers controlled energy below the skin for scars, texture and tightening indications." },
      { label: "Skin tightening devices", description: "Energy-based procedures selected to support gradual collagen remodelling and mild laxity improvement." },
    ],
  },
  {
    slug: "aesthetic-dermatology",
    title: "Aesthetic dermatology",
    eyebrow: "Skin quality and ageing",
    summary: "Dermatologist-led aesthetic planning focused on proportion, skin quality, gradual change and transparent discussion of risk.",
    treatments: [
      { label: "Sculptra collagen biostimulation", href: "/treatments/sculptra", description: "Injectable poly-L-lactic acid treatment intended to stimulate gradual collagen production and structural support." },
      { label: "Dermal fillers", description: "Injectable gels used to restore selected volume, soften folds or refine facial and lip contours." },
      { label: "Wrinkle relaxers", description: "Targeted injections that temporarily reduce selected muscle movement and soften dynamic expression lines." },
      { label: "HIFU treatment", description: "Focused ultrasound treatment used for non-surgical lifting and tightening in suitable areas." },
      { label: "Skin boosters and Profhilo", description: "Injectable skin-quality treatments designed to support hydration, elasticity and overall skin appearance." },
      { label: "Chemical peels", description: "Customised exfoliating solutions used for acne, pigmentation, texture, fine lines or brightness." },
      { label: "Hydrofacial", description: "A hydrodermabrasion facial for surface cleansing, gentle exfoliation and temporary hydration, tailored to skin sensitivity." },
      { label: "Medifacials", description: "Clinic-based facial protocols tailored to hydration, congestion, sensitivity, brightness or event preparation." },
      { label: "Microneedling with Dermapen", description: "Controlled microneedling used to stimulate repair and improve selected scars, pores and texture concerns." },
      { label: "Vampire facial / PRP skin", description: "Platelet-rich plasma combined with an appropriate delivery method to support skin rejuvenation and collagen response." },
      { label: "GFC skin treatment", description: "Growth-factor concentrate treatment used within selected skin-rejuvenation protocols." },
      { label: "Stretch-mark reduction", description: "Combination treatment planning to soften the colour and texture of stretch marks over multiple sessions." },
      { label: "IV glutathione", description: "Evidence and safety review for intravenous glutathione, including the limits of cosmetic lightening claims and diagnosis-led alternatives." },
    ],
  },
  {
    slug: "cosmetic-enhancement",
    title: "Cosmetic enhancement",
    eyebrow: "Feature definition",
    summary: "Selected cosmetic procedures intended to enhance brows, lips or overall complexion after suitability review.",
    treatments: [
      { label: "BB Glow", description: "Review of tinted needling procedures, product and delivery-route questions, evidence limits and alternatives for uneven tone." },
      { label: "Microblading", description: "Semi-permanent hairstroke pigmentation used to improve the apparent shape and fullness of suitable eyebrows." },
      { label: "Micropigmentation", description: "Cosmetic pigment placement used for selected brow, lip or feature-enhancement indications." },
    ],
  },
];

export function treatmentSlug(label) {
  return label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\//g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const treatmentCategories = rawTreatmentCategories.map((category) => ({
  ...category,
  treatments: category.treatments.map((treatment) => {
    const slug = treatmentSlug(treatment.label);
    return {
      ...treatment,
      slug,
      href: treatment.href || `/treatments/${slug}`,
      categorySlug: category.slug,
      categoryTitle: category.title,
      categorySummary: category.summary,
    };
  }),
}));

export function getTreatmentCategory(slug) {
  return treatmentCategories.find((category) => category.slug === slug);
}

export function getTreatment(slug) {
  for (const category of treatmentCategories) {
    const treatment = category.treatments.find((item) => item.slug === slug);
    if (treatment) return { ...treatment, category };
  }
  return undefined;
}

export function getAllTreatments() {
  return treatmentCategories.flatMap((category) =>
    category.treatments.map((treatment) => ({ ...treatment, category })),
  );
}
