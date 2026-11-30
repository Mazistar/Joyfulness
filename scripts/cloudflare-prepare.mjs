// Run after `npm run build`, only for the Cloudflare deployment of meshugaat.com.
// The ChatGPT Sites build is unaffected: it never runs this script.
import { readFileSync, writeFileSync } from "node:fs";

const path = new URL("../dist/server/wrangler.json", import.meta.url);
const config = JSON.parse(readFileSync(path, "utf8"));

config.name = "meshugaat";
// Serve only on meshugaat.com — no duplicate *.workers.dev copies for search engines.
config.workers_dev = false;
config.preview_urls = false;
config.d1_databases = [{
  binding: "DB",
  database_name: "joyfulness-db",
  database_id: "9268e70b-0ac2-4301-b3a7-76427e1d27f7",
  migrations_dir: "../../drizzle",
}];
config.vars = {
  ...config.vars,
  DEPLOY_TARGET: "cloudflare",
  CF_ACCESS_TEAM_DOMAIN: process.env.CF_ACCESS_TEAM_DOMAIN ?? "",
  CF_ACCESS_AUD: process.env.CF_ACCESS_AUD ?? "",
};

writeFileSync(path, JSON.stringify(config));
console.log("Prepared dist/server/wrangler.json for Cloudflare (worker: meshugaat).");
