import { once } from "node:events";
import { readFile, writeFile } from "node:fs/promises";
import app from "../src/app.js";
import { renderLanguageCard } from "../src/components/langsSvg.js";
import { parseShares } from "./language-shares.js";
import { versionCard } from "./card-version.js";

const root = new URL("../", import.meta.url);
const readme = new URL("README.md", root);

// A scheduled run has access to public counters only. Never replace the
// all-repository language card with the public subset.
const shares = process.env.LANGUAGE_SHARES ? parseShares(process.env.LANGUAGE_SHARES) : null;
const server = app.listen(0, "127.0.0.1");
try {
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(origin + "/api/stats?username=RisinaLiliia");
  const stats = (await response.text()).trim().replace(/[ \t]+$/gm, "");
  if (!response.ok || !response.headers.get("content-type")?.startsWith("image/svg+xml")
    || !stats.startsWith("<svg") || !stats.endsWith("</svg>")) {
    throw new Error(`Keine gültige Statistik (HTTP ${response.status})`);
  }
  const cards = [{ route: "stats", svg: stats }];
  if (shares) cards.push({ route: "top-langs", svg: renderLanguageCard(shares) });

  let profile = await readFile(readme, "utf8");
  for (const { route, svg } of cards) {
    profile = versionCard(profile, route, svg);
    await writeFile(new URL(`assets/profile/${route}.svg`, root), svg + "\n");
  }
  await writeFile(readme, profile);
} finally {
  server.close();
}
