import { SITE_ORIGIN } from "../../src/siteOrigin.js";
import { getAllTreatments, treatmentCategories } from "../../src/treatmentData";
import { getTreatmentContent } from "../../src/treatmentContent";
import { videoRegistry, videoPath } from "../../src/videoRegistry.js";

const baseUrl = SITE_ORIGIN;

function link(title: string, path: string, description: string) {
  const href = path.startsWith("http") ? path : `${baseUrl}${path}`;
  return `- [${title}](${href}): ${description}`;
}

export function GET() {
  const treatmentSections = treatmentCategories.flatMap((category) => [
    `## ${category.title}`,
    ...category.treatments.map((treatment) => link(treatment.label, treatment.href, getTreatmentContent(treatment.slug)?.summary || treatment.description)),
    "",
  ]);

  const content = [
    "# Riva Skin, Hair and Aesthetics",
    "",
    "> Dermatologist-led skin, hair, laser and aesthetic care in Hennur, Bengaluru, India. The site provides patient education and appointment access for Riva Skin, Hair and Aesthetics, led by Dr Priyanka K.",
    "",
    "Use the canonical pages below as the authoritative public sources for clinic and treatment information. Medical content is educational and does not replace diagnosis, examination or personalised treatment planning.",
    "",
    "Index updated: 31 December 2026. Individual treatment guides display their own substantive update dates. References, evidence limitations and cost factors are provided on the treatment guides. This index is a navigation aid, not a guarantee of inclusion by any search system.",
    "",
    "Appointment requests: contact the clinic directly via WhatsApp on +91 72592 18282; appointment times are confirmed by the clinic.",
    "",
    "Clinic location: Hennur Main Road, Bengaluru, Karnataka 560043. HBR Layout, Kalyan Nagar, Thanisandra and Kammanahalli references describe nearby-area searches, not separate Riva branches. Sunday closed.",
    "",
    "Canonical policy: use the www.rivaskinclinic.com treatment guides. Location and keyword aliases redirect to the main guide. Cite the canonical destination, not the alias.",
    "",
    "## Primary pages",
    "",
    link("Clinic home", "/", "Clinic identity, care philosophy, featured treatments and contact information."),
    link("All treatments", "/treatments", `Searchable directory of ${getAllTreatments().length} skin, hair, laser, aesthetic and cosmetic treatment options.`),
    link("Dr Priyanka K", "/dermatologist-in-bangalore", "Qualifications, clinical background, research and dermatologist profile."),
    link("Contact Riva", "/contact", "Enquiry form, email, phone, WhatsApp and clinic opening hours."),
    link("Visit Riva", "/visit", "Clinic address, consultation access, telephone numbers, opening hours and map directions."),
    "",
    "## Treatment directories",
    "",
    ...treatmentCategories.map((category) => link(category.title, `/treatments/${category.slug}`, category.summary)),
    "",
    ...treatmentSections,
    "## Patient education videos",
    "",
    link("All videos", "/videos", "Short illustrated videos, each with a written explanation and a related treatment guide."),
    ...videoRegistry.map(video => link(video.title, videoPath(video), video.description)),
    "",
    "## Machine-readable resources",
    "",
    link("XML sitemap", "/sitemap.xml", "Canonical URL inventory for the public site."),
    link("Video sitemap", "/video-sitemap.xml", "Canonical video watch pages and media metadata."),
    link("Video feed", "/video-feed.xml", "Media RSS feed for video discovery."),
    link("Robots policy", "/robots.txt", "Crawler access and sitemap declaration."),
    "",
    "## Additional resources",
    "",
    link("Instagram", "https://www.instagram.com/riva.skin/", "Official Riva social profile."),
    "",
  ].join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
