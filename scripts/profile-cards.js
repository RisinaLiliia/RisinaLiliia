import { once } from "node:events";
import { readFile, writeFile } from "node:fs/promises";
import app from "../src/app.js";
import { versionCard } from "./card-version.js";

const root = new URL("../", import.meta.url);
const readme = new URL("README.md", root);
const stamp = /<!-- cards-date -->\d{2}\.\d{2}\.\d{4}/;

// Use the same routes as the public API without relying on the Render deployment.
const server = app.listen(0, "127.0.0.1");
try {
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  const cards = await Promise.all(["stats", "top-langs"].map(async route => {
    const response = await fetch(`${origin}/api/${route}?username=RisinaLiliia`);
    const svg = (await response.text()).trim().replace(/[ \t]+$/gm, "");
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/svg+xml")
      || !svg.startsWith("<svg") || !svg.endsWith("</svg>")) {
      throw new Error(`Keine gültige SVG-Karte für ${route} (HTTP ${response.status})`);
    }
    return { route, svg };
  }));

  // Only replace the snapshots once both requests have succeeded.
  let profile = await readFile(readme, "utf8");
  if (!stamp.test(profile)) throw new Error("Datumsmarkierung fehlt in README.md");
  for (const { route, svg } of cards) {
    profile = versionCard(profile, route, svg);
    await writeFile(new URL(`assets/profile/${route}.svg`, root), svg + "\n");
  }
  const date = new Intl.DateTimeFormat("de-DE", {
    day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Berlin",
  }).format(new Date());
  await writeFile(readme, profile.replace(stamp, `<!-- cards-date -->${date}`));
} finally {
  server.close();
}
