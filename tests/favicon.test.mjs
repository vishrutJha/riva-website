import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = path => readFileSync(new URL(path, import.meta.url));

test("favicon uses the clinic's existing lotus outline", () => {
  const brand = read("../src/Brand.jsx").toString();
  const favicon = read("../public/favicon.svg").toString();
  const flower = brand.match(/d="(M42\.096 47\.948[^"]+)"/)?.[1];
  assert.ok(flower);
  assert.ok(favicon.includes(flower));
  assert.doesNotMatch(favicon, /<text\b/);
});

test("favicon raster versions and manifest are consistent", () => {
  for (const [file, size] of [
    ["favicon-48.png",48],["apple-touch-icon.png",180],["icon-192.png",192],["icon-512.png",512],
  ]) {
    const png = read("../public/" + file);
    assert.equal(png.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
    assert.equal(png.readUInt32BE(16),size);
    assert.equal(png.readUInt32BE(20),size);
  }
  const ico = read("../public/favicon.ico");
  assert.equal(ico.readUInt16LE(2),1);
  assert.equal(ico.readUInt16LE(4),3);
  const manifest = JSON.parse(read("../public/site.webmanifest"));
  for (const icon of manifest.icons) assert.ok(read("../public" + icon.src).length);
  const layout = read("../app/layout.tsx").toString();
  for (const path of ["/favicon.svg","/favicon-48.png","/favicon.ico","/apple-touch-icon.png"]) assert.ok(layout.includes(path));
});
