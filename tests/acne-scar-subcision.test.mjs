import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = path => readFileSync(new URL(path, import.meta.url));
const page = read("../src/AcneScarTreatmentDetail.jsx").toString();
test("subcision guide includes opt-in video, poster and complete text equivalent", () => {
  assert.match(page, /<section id="subcision-explained"/);
  assert.match(page, /<video controls playsInline preload="metadata" poster="\/acne-scars\/subcision-poster.png"/);
  assert.doesNotMatch(page, /<video[^>]*autoPlay/);
  assert.match(page, /aria-describedby="subcision-caption subcision-description"/);
  assert.match(page, /id="subcision-description"[^>]*>A cross-section/);
  assert.match(page, /<source src="\/acne-scars\/subcision-explainer.mp4" type="video\/mp4"/);
  const mp4 = read("../public/acne-scars/subcision-explainer.mp4");
  assert.ok(mp4.length > 10000 && mp4.length < 1024 * 1024, "compressed MP4 under 1 MiB");
  assert.equal(mp4.toString("ascii", 4, 8), "ftyp");
  const png = read("../public/acne-scars/subcision-poster.png");
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
});
test("new acne scar FAQs are in the shared visible and structured-data inventory", () => {
  const list = page.slice(page.indexOf("const faqs = ["), page.indexOf("export default function"));
  for (const q of [
    "Can a photo tell whether I need subcision?",
    "Does every scar on my cheek need to be released?",
    "Why might subcision and resurfacing be planned for different visits?",
    "What if I feel a firm lump after subcision?",
  ]) assert.ok(list.includes(q), q);
  assert.ok(page.includes("faqs={[...faqs, ...(profile?.faqs || [])]}"));
  assert.match(page, /\{faqs\.map\(f=><details/);
});
