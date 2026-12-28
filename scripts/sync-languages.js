// Local only. Use the signed-in GitHub CLI without exporting its credentials.
import { spawnSync } from "node:child_process";
import { aggregateLanguages, parseShares } from "./language-shares.js";

const owner = "RisinaLiliia";
const repo = owner + "/" + owner;

function gh(args, input) {
  const result = spawnSync("gh", args, {
    encoding: "utf8", input, timeout: 60000, maxBuffer: 8 * 1024 * 1024,
    env: { ...process.env, GH_HOST: "github.com", GH_PROMPT_DISABLED: "1" },
  });
  // Do not forward API errors, response bodies or repository identifiers.
  if (result.status !== 0) throw new Error("GitHub-Abfrage fehlgeschlagen. Zugriff prüfen.");
  return result.stdout.trim();
}

function collect() {
  const listing = gh(["api", "--paginate",
    "user/repos?per_page=100&visibility=all&affiliation=owner,collaborator,organization_member",
    "--jq", ".[] | [.node_id, .private] | @json"]);
  const repos = new Map(listing.split("\n").map(line => JSON.parse(line)));
  if (![...repos.values()].includes(true) || ![...repos.values()].includes(false)) {
    throw new Error("Kein vollständiger Zugriff auf öffentliche und private Repositories.");
  }
  const query = `query($ids: [ID!]!) {
    viewer { login }
    nodes(ids: $ids) {
      ... on Repository {
        id
        languages(first: 100) { totalCount totalSize edges { size node { name } } }
      }
    }
  }`;
  const keys = [...repos.keys()];
  const rows = [];
  for (let i = 0; i < keys.length; i += 50) {
    const ids = keys.slice(i, i + 50);
    const { data, errors } = JSON.parse(gh(["api", "graphql", "--input", "-"],
      JSON.stringify({ query, variables: { ids } })));
    if (errors?.length || data?.viewer?.login !== owner ||
        data.nodes.length !== ids.length ||
        data.nodes.some((node, j) => node?.id !== ids[j] || !node.languages)) {
      throw new Error("Unvollständiges GitHub-Ergebnis.");
    }
    rows.push(...data.nodes);
  }
  return aggregateLanguages(rows);
}

try {
  const language_shares = JSON.stringify(collect());
  parseShares(language_shares);
  if (process.argv.includes("--publish")) {
    console.log(gh(["workflow", "run", "profile-cards.yml", "--repo", repo,
      "--ref", "main", "--json"], JSON.stringify({ language_shares })));
  } else {
    console.log(language_shares);
  }
} catch {
  console.error("Sprachanteile nicht aktualisiert. GitHub-Zugriff und Daten prüfen.");
  process.exitCode = 1;
}
