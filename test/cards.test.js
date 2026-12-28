import test from "node:test";
import assert from "node:assert/strict";
import { generateLangsSVG } from "../src/components/langsSvg.js";
import { generateStatsSVG } from "../src/components/statsSvg.js";

test("Die Profilkarte behält alle fünf Kennzahlen in ihrer Reihenfolge", () => {
  const svg = generateStatsSVG("Test", {
    repoCount: 41, stars: 7, forks: 0, commits: 1234, pullRequests: 27,
  });
  const values = [...svg.matchAll(/<text[^>]+>([^<]+)<\/text>/g)]
    .map(match => match[1].trim());
  assert.deepEqual(values, [
    "GitHub-Statistiken", "41", "Repos", "7", "Stars", "0", "Forks",
    "Letzte 365 Tage", "1234", "Commits", "27", "Pull Requests",
  ]);
});

test("Beide Karten skalieren im selben Seitenverhältnis", () => {
  const size = svg => svg.match(/viewBox="([^"]+)"/)?.[1];
  const stats = size(generateStatsSVG("Test", {}));
  assert.ok(stats);
  for (const n of [0, 1, 4, 6, 8]) {
    const data = Array.from({length: n}, (_, i) => ["Sprache " + i, 1]);
    assert.equal(size(generateLangsSVG(data)), stats);
  }
});

test("Anteile berücksichtigen alle Sprachen, auch jenseits der ersten sechs", () => {
  const svg = generateLangsSVG([
    ["A & B", 50], ["Z", 5], ["C", 10], ["D", 10], ["E", 10],
    ["F", 10], ["G", 5], ["Fehler", -1], ["Null", 0],
  ]);
  assert.match(svg, /A &amp; B.*50,00/);
  assert.match(svg, /Weitere.*10,00/);
  assert.doesNotMatch(svg, /Fehler|Null|NaN|Infinity/);
});

test("Leere Daten erzeugen keine erfundenen Prozentwerte", () => {
  assert.match(generateLangsSVG([]), /Keine Sprachdaten verfügbar/);
  assert.doesNotMatch(generateLangsSVG([["C", 0]]), /NaN|Infinity|%/);
});

test("Python wird wie jede andere Sprache nach Bytes gewichtet", () => {
  const svg = generateLangsSVG([["Python", 200], ["TypeScript", 600]]);
  assert.match(svg, /Python<tspan[^>]*>25,00 %/);
  assert.match(svg, /TypeScript<tspan[^>]*>75,00 %/);
  assert.doesNotMatch(generateLangsSVG([["TypeScript", 600]]), /Python/);
});
