import { SITE_ORIGIN } from './siteOrigin.js';

// One source of truth for the watch library, HTML, metadata, search and feeds.
// Date-only values reflect documented release days, not invented clock times.
// New records must be explicitly approved before entering this production registry.
export const VIDEO_LIBRARY_UPDATED = '2026-12-31';
export const VIDEO_HUB_PATH = '/videos';
const sources = (entries) => entries.map(([label,url])=>({label,url}));
export const videoRegistry = [
  {
    id:'subcision', watchSlug:'how-subcision-works', treatmentSlug:'acne-scar-treatment', treatmentAnchor:'subcision-explained',
    topic:'Acne scars', title:'How subcision works for selected acne scars',
    description:'See how fibrous bands can tether a depressed acne scar, what subcision releases, and why healing and reassessment matter.',
    contentPath:'/acne-scars/subcision-explainer.mp4', posterPath:'/acne-scars/subcision-poster.png', durationSeconds:16, byteLength:603482,
    firstPublishedAt:'2026-12-22', watchModifiedAt:'2026-12-28', width:1080, height:1080, language:'en-IN',
    transcript:[
      'A simplified skin cross-section shows a depressed scar held down by fibrous bands beneath the surface. The bands can tether selected rolling scars.',
      'A dermatologist may release selected underlying bands. The illustration shows separation of the bands, not instant scar removal or a predicted outcome.',
      'After healing, the dermatologist reassesses remaining scars, recovery and response before deciding on the next step. Results vary.'
    ],
    sources:sources([['DermNet: subcision','https://dermnetnz.org/topics/subcision'],['Indian dermatology surgery guidance','https://ijdvl.com/standard-guidelines-of-care-for-acne-surgery/']]),
    keywords:['subcision','rolling scars','acne scar treatment','fibrous bands'],
  },
  {
    id:'laser-hair-reduction', watchSlug:'how-laser-hair-reduction-works', treatmentSlug:'laser-hair-reduction', treatmentAnchor:'how-laser-targets-the-root',
    topic:'Laser hair reduction', title:'How laser hair reduction targets the root',
    description:'See how pigment absorbs laser energy, why growing follicles respond best, and why a personalised series of treatments may be needed.',
    contentPath:'/laser-hair-reduction/root-mechanism.mp4', posterPath:'/laser-hair-reduction/root-mechanism-poster.png', durationSeconds:35, byteLength:953714,
    firstPublishedAt:'2026-12-23', watchModifiedAt:'2026-12-28', width:1080, height:1080, language:'en-IN',
    transcript:[
      'In a skin cutaway, laser light passes through the skin and melanin in suitable hair absorbs energy. Light converts to heat; this can affect follicle growth structures and reduce future regrowth.',
      'Follicles cycle through active growth (anagen), transition (catagen) and rest (telogen). Growing hair responds best. At later visits, different hairs may be in active growth, so appointments are spaced apart.',
      'A possible response is less visible growth and finer regrowth; some hair can remain. Mayo Clinic describes a typical initial course of four to eight sessions, usually spaced weeks apart. The clinician personalises the count and intervals to the area, hair, skin and response. Maintenance may help; no result is guaranteed.'
    ],
    sources:sources([['Mayo Clinic: laser hair removal','https://www.mayoclinic.org/tests-procedures/laser-hair-removal/about/pac-20394555'],['Hair-growth phase and laser response','https://pubmed.ncbi.nlm.nih.gov/10637001/']]),
    keywords:['laser hair removal','laser hair reduction sessions','hair follicle','hair growth cycle'],
  },
  {
    id:'post-inflammatory-pigmentation', watchSlug:'why-dark-marks-persist-after-acne', treatmentSlug:'pigmentation-treatment', treatmentAnchor:'why-dark-marks-persist',
    topic:'Pigmentation', title:'Why dark marks can remain after acne',
    description:'Learn why post-inflammatory hyperpigmentation can outlast a pimple, how pigment depth matters, and why addressing the cause comes first.',
    contentPath:'/pigmentation-treatment/pih-explainer.mp4', posterPath:'/pigmentation-treatment/pih-explainer-poster.png', durationSeconds:20, byteLength:601696,
    firstPublishedAt:'2026-12-24', watchModifiedAt:'2026-12-28', width:1080, height:1080, language:'en-IN',
    transcript:[
      'Inflammation can signal pigment-producing cells to make more melanin. A schematic shows a pimple and pigment left behind after inflammation.',
      'Pigment in the outer skin may fade sooner; in deeper skin it can linger longer. Colour alone cannot establish depth or cause.',
      'A stepwise plan addresses ongoing inflammation, protects the skin from light with a tolerable routine, and selects pigment-directed care after diagnosis. Improvement is gradual; stronger procedures are not always better. Individual response varies.'
    ],
    sources:sources([['DermNet: post-inflammatory hyperpigmentation','https://dermnetnz.org/topics/postinflammatory-hyperpigmentation'],['Global consensus on melanin hyperpigmentation disorders','https://doi.org/10.1111/jdv.70185']]),
    keywords:['post inflammatory hyperpigmentation','PIH','dark spots','acne marks','pigmentation'],
  },
  {
    id:'melasma', watchSlug:'why-melasma-can-return', treatmentSlug:'melasma-treatment', treatmentAnchor:'why-melasma-needs-maintenance',
    topic:'Melasma', title:'Why melasma can return after treatment',
    description:'An illustration of light-sensitive pigmentation, gradual improvement with tailored care, and why ongoing protection and maintenance matter.',
    contentPath:'/melasma-treatment/melasma-explainer.mp4', posterPath:'/melasma-treatment/melasma-explainer-poster.png', durationSeconds:20, byteLength:530665,
    // Owner-approved main release 26 Dec; public deployment independently checked 27 Dec.
    firstPublishedAt:'2026-12-26', watchModifiedAt:'2026-12-28', width:1080, height:1080, language:'en-IN',
    transcript:[
      'UV and visible light can stimulate more pigment and darken existing patches. Hormones and individual susceptibility can also contribute.',
      'The same illustrated face shows that protection and personalised treatment may gradually reduce excess pigment. The natural skin tone stays the same. Some pigment can remain.',
      'Melasma can return even after visible improvement. Keep protecting the skin and continue the agreed maintenance and follow-up plan. Results vary; this is an illustration, not a patient outcome.'
    ],
    sources:sources([['DermNet: melasma','https://dermnetnz.org/topics/melasma'],['American Academy of Dermatology: melasma','https://www.aad.org/public/diseases/a-z/melasma-overview']]),
    keywords:['melasma','melasma maintenance','recurring pigmentation','sun protection'],
  },
  {
    id:'hair-fall', watchSlug:'hair-fall-or-hair-loss', treatmentSlug:'hair-fall-consultation', treatmentAnchor:'hair-fall-consultation-walkthrough',
    topic:'Hair and scalp', title:'Hair fall or hair loss? Four common patterns',
    description:'Compare excessive shedding, gradual thinning, sudden patches and traction hair loss, and learn why a scalp examination matters.',
    contentPath:'/hair-fall-consultation/hair-loss-types.mp4', posterPath:'/hair-fall-consultation/hair-loss-types-poster.png', durationSeconds:34, byteLength:894428,
    // Revised approved version released to main on 26 Dec; verified public 27 Dec.
    firstPublishedAt:'2026-12-26', watchModifiedAt:'2026-12-28', width:1080, height:1080, language:'en-IN',
    transcript:[
      'More shed strands, a wider part or a sudden patch can be clues to different causes of hair loss.',
      'Telogen effluvium can cause diffuse shedding, sometimes months after illness, childbirth or weight loss. Pattern hair loss may cause gradual thinning, a wider part or a receding hairline. They can coexist.',
      'Alopecia areata may cause sudden round or oval patches and involves the immune system. Traction alopecia can result from repeated pulling from tight hairstyles. Appearance alone cannot confirm a diagnosis.',
      'A dermatologist asks about timing, triggers and symptoms and examines the scalp for pattern and follicle clues, with selected tests if needed. A painful, inflamed or scaly scalp warrants prompt assessment; some inflammatory conditions can scar follicles. The video invites a dermatologist-led hair and scalp consultation at Riva in Hennur.'
    ],
    sources:sources([['DermNet: telogen effluvium','https://dermnetnz.org/topics/telogen-effluvium'],['AAD: alopecia areata','https://www.aad.org/public/diseases/hair-loss/types/alopecia'],['DermNet: traction alopecia','https://dermnetnz.org/topics/traction-alopecia'],['AAD: hair loss diagnosis and treatment','https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat']]),
    keywords:['hair fall','hair loss types','telogen effluvium','alopecia areata','traction alopecia'],
  },
  {
    id:'pattern-hair-loss', watchSlug:'why-hair-becomes-finer', treatmentSlug:'pattern-hair-loss-treatment', treatmentAnchor:'why-hair-becomes-finer',
    topic:'Hair and scalp', title:'Why hair becomes finer in pattern hair loss',
    description:'A visual guide to follicle miniaturisation, why a part can widen without obvious shedding, and the aim of preserving existing hair.',
    contentPath:'/pattern-hair-loss-treatment/follicle-miniaturisation.mp4', posterPath:'/pattern-hair-loss-treatment/follicle-miniaturisation-poster.png', durationSeconds:34, byteLength:873332,
    firstPublishedAt:'2026-12-28', watchModifiedAt:'2026-12-28', width:1080, height:1080, language:'en-IN',
    transcript:[
      'Hair can become finer before you notice more hairs falling. The illustration shows a widening part.',
      'In successive growth cycles, a susceptible follicle can produce progressively narrower and shorter strands. This is follicle miniaturisation.',
      'Magnified scalp examination can reveal mixed strand widths. The dermatologist assesses the distribution and other possible causes; the illustration is not a diagnosis.',
      'A realistic treatment goal is maintaining coverage where possible. Review density and tolerability over months. Some responsive follicles may improve, but results vary and regrowth is not guaranteed. The outro invites viewers to explore pattern hair-loss care or book a consultation at Riva.'
    ],
    sources:sources([['DermNet: trichoscopy of hair loss','https://dermnetnz.org/topics/trichoscopy-of-generalised-noncicatricial-hair-loss'],['DermNet: female pattern hair loss','https://dermnetnz.org/topics/female-pattern-hair-loss'],['AAD: hair loss diagnosis and treatment','https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat']]),
    keywords:['pattern hair loss','androgenetic alopecia','hair thinning','follicle miniaturisation','widening part'],
  },
  {
    id:'gfc-versus-prp', watchSlug:'gfc-vs-prp-hair-treatment', treatmentSlug:'gfc-hair-treatment', treatmentAnchor:'gfc-versus-prp',
    topic:'GFC hair treatment', title:'GFC vs PRP for hair loss: what is the difference?',
    description:'See how PRP retains platelets while GFC collects released growth factors, their shared goal of supporting viable follicles, and why diagnosis and a review plan matter more than marketing labels.',
    contentPath:'/gfc-hair-treatment/gfc-versus-prp.mp4', posterPath:'/gfc-hair-treatment/gfc-versus-prp-poster.png', durationSeconds:34, byteLength:605142,
    firstPublishedAt:'2026-12-29', watchModifiedAt:'2026-12-29', width:1080, height:1080, language:'en-IN',
    transcript:[
      'PRP or GFC? Same blood, different preparation. What actually reaches the scalp? A blood drop branches to PRP and GFC.',
      'Platelets versus released signals. PRP, platelet-rich plasma, contains platelets. GFC, growth factor concentrate, collects released factors. Both come from your blood. Processing systems vary. The vials illustrate platelet and signal symbols, not a concentration scale.',
      'Different preparation, shared goal. Growth-factor signals may support existing, viable follicles. The scalp schematic is not a prediction of regrowth.',
      'Concentrated does not mean guaranteed. Which type of hair loss is it? What other treatment is needed? How will progress be measured? Studies are promising, but no preparation is proven best for everyone.',
      'Which option fits your hair loss? Book a dermatologist-led hair consultation in Hennur, or learn more on the Riva GFC treatment page.'
    ],
    sources:sources([['Choubey and colleagues: randomized GFC versus PRP comparison','https://doi.org/10.25259/JCAS_46_2026'],['Bhargava and colleagues: small GFC report','https://pubmed.ncbi.nlm.nih.gov/39070330/'],['AAD: hair loss diagnosis and treatment','https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat']]),
    keywords:['GFC hair treatment difference','PRP vs GFC','growth factor concentrate','platelet rich plasma','pattern hair loss'],
  },
  {
    id:'fractional-co2', watchSlug:'why-fractional-co2-uses-tiny-treatment-zones', treatmentSlug:'fractional-co2-laser-resurfacing', treatmentAnchor:'how-fractional-co2-works',
    topic:'Laser resurfacing', title:'Why fractional CO₂ laser treats skin in tiny zones',
    description:'See how fractional CO₂ creates microscopic treatment columns, why the skin between them matters for healing, and how scar type and pigment risk guide dermatologist-led resurfacing. Includes an illustrative scar texture comparison.',
    contentPath:'/fractional-co2-laser-resurfacing/fractional-co2-zones.mp4', posterPath:'/fractional-co2-laser-resurfacing/fractional-co2-zones-poster.png', durationSeconds:40, byteLength:1005568,
    firstPublishedAt:'2026-12-30', watchModifiedAt:'2026-12-30', width:1080, height:1080, language:'en-IN',
    transcript:[
      'Why tiny dots instead of one big laser pass? A dotted pattern shows separate treatment zones. The spaces between the dots are the important part.',
      'Small zones, skin in between. A cross-section illustrates microscopic ablated columns. Surrounding untreated skin supports repair.',
      'Healing is not the same as the final result. Controlled treatment zones are followed by surface repair; over time collagen remodels. Texture may gradually improve. Early swelling is not proof of scar correction.',
      'More intense is not always better. Scar pattern, pigment history and healing guide the choice. Darker or lighter marks can occur, particularly in pigment-prone skin. A dermatologist balances treatment depth, risk and recovery.',
      'An illustrative comparison shows acne scar texture before and after healing, with partial softening of scar edges, remaining scars and pores. Individual results vary. No patient photograph is used.',
      'Is CO₂ the right laser for your scars? Understand your scar type and pigmentation risk with a dermatologist. Explore fractional CO₂ care at Riva, Hennur.'
    ],
    sources:sources([['Human-skin histology study','https://pubmed.ncbi.nlm.nih.gov/17311274/'],['AAD: acne scar treatment','https://www.aad.org/public/diseases/acne/derm-treat/scars/treatment'],['Clinical trial in Asian skin','https://pubmed.ncbi.nlm.nih.gov/20633798/'],['AAD: laser care and skin of colour','https://www.aad.org/public/diseases/a-z/skin-conditions-lasers-treat']]),
    keywords:['fractional CO2 laser','CO2 laser for acne scars','laser resurfacing','fractional treatment zones','CO2 laser healing','pigment risk'],
  },
  {
    id:'mnrf-energy', watchSlug:'how-rf-microneedling-works', treatmentSlug:'mnrf', treatmentAnchor:'how-mnrf-delivers-energy',
    topic:'Radiofrequency microneedling', title:'How MNRF (radiofrequency microneedling) works',
    description:'Learn how MNRF combines tiny electrodes with RF-induced heat, how it differs from mechanical microneedling and laser resurfacing, and why scar type, anatomy, recovery and safety guide the choice.',
    contentPath:'/mnrf/mnrf-energy-explainer.mp4', posterPath:'/mnrf/mnrf-energy-poster.png', durationSeconds:34, byteLength:655006,
    firstPublishedAt:'2026-12-31', watchModifiedAt:'2026-12-31', width:1080, height:1080, language:'en-IN',
    transcript:[
      'MNRF is not a laser. Tiny electrodes deliver RF-induced heat into selected tissue rather than using laser light.',
      'Mechanical microneedling creates tiny punctures; MNRF adds electrical energy that produces heat within tissue. Device designs and energy patterns vary.',
      'Controlled injury supports a repair response and collagen remodelling over time. Selected depressed scars may soften; clinical results vary. Conceptual collagen fibres are illustrated.',
      'Heat in the wrong tissue can harm. Ask what scar structure is being addressed and which tissue is the intended target. Burns, scarring, unwanted fat loss and nerve injury are reported serious risks (FDA October 2025).',
      'MNRF, CO₂ or another treatment? Choose a plan based on scar pattern, skin and recovery needs. Explore dermatologist-led scar care at Riva, Hennur.'
    ],
    sources:sources([['Clinical RF microneedling mechanism study','https://pubmed.ncbi.nlm.nih.gov/26472097/'],['Randomized split-face RF/CO₂ comparison','https://pubmed.ncbi.nlm.nih.gov/42312398/'],['FDA: microneedling devices','https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices'],['FDA: potential risks of RF microneedling','https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication']]),
    keywords:['MNRF','RF microneedling','radiofrequency microneedling','acne scar treatment','MNRF vs CO2','collagen remodelling','MNRF recovery'],
  },
];

export const videoPath = video => `/videos/${video.watchSlug}`;
export const videoUrl = video => SITE_ORIGIN+videoPath(video);
export const treatmentPathForVideo = video => `/treatments/${video.treatmentSlug}`;
export const treatmentSectionForVideo = video => treatmentPathForVideo(video)+'#'+video.treatmentAnchor;
export const mediaUrl = path => SITE_ORIGIN+path;
export const videoDuration = video => `PT${video.durationSeconds}S`;
export const getVideo = slug => videoRegistry.find(v=>v.watchSlug===slug);
export const getTreatmentVideo = slug => videoRegistry.find(v=>v.treatmentSlug===slug);
export const getVideoSearchEntries = () => [
  {href:VIDEO_HUB_PATH,kind:'video',category:'Video library',title:'Skin, hair and treatment videos',description:'Watch short Riva patient education explainers about skin, hair and laser treatments.',keywords:['videos','video library','explainer']},
  ...videoRegistry.map(v=>({href:videoPath(v),kind:'video',category:v.topic,title:v.title,description:v.description,keywords:[...v.keywords,'video','explainer']})),
];
