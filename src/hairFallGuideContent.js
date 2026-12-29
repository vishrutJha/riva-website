// Original patient-education content. These patterns are clues, not diagnoses.
// Keep the profile's evidence references in sync when updating clinical material.
export const hairFallCauses = [
  { cause: "Inherited pattern hair loss (androgenetic alopecia)", clue: "Slowly widening part, thinning crown or receding hairline; hair may become finer.", assessment: "Family history, distribution and follicle miniaturisation. A genetic sensitivity to hormones, including DHT, can contribute." },
  { cause: "Telogen effluvium (temporary shedding)", clue: "More hair in the shower or on the pillow, often after fever, surgery, illness, emotional stress or rapid weight loss.", assessment: "Review events in the preceding few months; check for ongoing triggers or overlapping pattern thinning." },
  { cause: "Hormonal and life-stage changes", clue: "Increased shedding after childbirth, changes in hormonal medicines or menopause; thinning with irregular periods or acne may occur.", assessment: "Pregnancy and menopause history, thyroid symptoms and possible PCOS-related androgen excess when indicated." },
  { cause: "Nutrition and medical conditions", clue: "Diffuse shedding with restrictive dieting, low protein intake, anaemia or other health changes.", assessment: "Diet, weight and symptoms; selected investigations such as blood count, iron status or thyroid tests if relevant." },
  { cause: "Alopecia areata", clue: "New smooth patches, sometimes affecting eyebrows, eyelashes, beard or other areas.", assessment: "An immune-mediated condition; examination may include nails and other hair-bearing areas." },
  { cause: "Scalp infection and inflammation", clue: "Itching, flakes, broken hairs, redness, painful swelling or pustules. Scalp ringworm is particularly important in children.", assessment: "Scalp examination and fungal testing if suspected; conditions such as psoriasis or seborrhoeic dermatitis need distinct care." },
  { cause: "Scarring alopecia", clue: "Patchy or progressive thinning with scalp discomfort, scale around hairs or smooth areas without visible follicular openings.", assessment: "Prompt examination for inflammatory disorders such as lichen planopilaris or discoid lupus; biopsy may clarify the diagnosis." },
  { cause: "Medicines and anagen effluvium", clue: "Shedding after a medicine change, or abrupt widespread loss during certain cancer treatments.", assessment: "Review medication timelines with the prescribing clinician. Chemotherapy can disrupt actively growing hairs; never stop essential medicines on your own." },
  { cause: "Traction and hair-shaft damage", clue: "Thinning at the edges, uneven short strands or increased breakage after repeated tight styles, heat or chemical processing.", assessment: "Distinguish broken shafts from follicular loss. Early changes in styling can help reduce further traction-related damage." },
  { cause: "Hair pulling or uncommon inherited conditions", clue: "Irregular patches of hairs of different lengths, or unusually sparse or fragile hair since childhood.", assessment: "Consider hair-pulling disorder, inherited shaft disorders or rare hypotrichosis; specialist assessment can identify the appropriate pathway." }
];

export const hairFallSigns = [
  { title: "In men", points: ["Gradual recession at the temples or hairline.", "Thinning on the crown or increased visible scalp.", "Sudden patchy loss, including in the beard."] },
  { title: "In women", points: ["A wider part or less fullness in a ponytail.", "Diffuse shedding after childbirth, illness or major weight change.", "Thinning with hormonal symptoms, or sudden patches."] },
  { title: "In children and young people", points: ["New bald patches or short broken hairs.", "Scaling or itching, particularly with patchy loss.", "Persistent sparse hair or unusual fragility. Arrange medical assessment rather than trying adult hair-growth products."] }
];

export const hairFallApproach = [
  { title: "Understand the cause", detail: "A dermatologist reviews the history, scalp and hair; the same symptoms can have different causes." },
  { title: "Investigate with purpose", detail: "Trichoscopy, hair-pull assessment or relevant tests may help narrow the diagnosis. Not everyone needs the same panel." },
  { title: "Choose the right pathway", detail: "Treat the identified trigger or scalp condition, consider medicines, and add procedures only when suitable." },
  { title: "Review what matters", detail: "Discuss realistic goals, treatment burden, risks, costs and a follow-up plan. Track changes in shedding, density or scalp symptoms." }
];
