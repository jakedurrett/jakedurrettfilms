// Mirror the production bindings into the adapter-generated `previews` config
// so preview (branch) deployments can actually serve the site.
//
// Why this exists:
// @astrojs/cloudflare auto-configures bindings (SESSION KV, and via the
// adapter the Worker also uses DB (D1), MEDIA (R2), IMAGES, and the EmDash
// Durable Object) and relies on Wrangler auto-provisioning at deploy time.
// That provisioning runs for production `wrangler deploy`, but the preview
// deployment path writes a separate `previews` block into
// dist/server/wrangler.json that only lists SESSION (by name, no id) and
// IMAGES. As a result preview deploys either fail with
//   binding SESSION ... must have a namespace_id specified [10021]
// or deploy without DB/MEDIA, so EmDash cannot read its database and every
// route returns 404.
//
// Wrangler deploys via the redirect in .wrangler/deploy/config.json, which
// points at dist/server/wrangler.json, so patching that file is sufficient
// for every deploy command (wrangler preview, versions upload, deploy).
//
// We copy the top-level binding definitions (which carry the real ids from
// wrangler.jsonc) into the `previews` block. For this personal pilot the
// preview reuses the same D1 database, R2 bucket, and session KV namespace as
// production, which is fine.

import { readFileSync, writeFileSync } from "node:fs";

const configPath = "dist/server/wrangler.json";

let config;
try {
	config = JSON.parse(readFileSync(configPath, "utf8"));
} catch (error) {
	console.log(
		`[patch-preview-kv] Skipped: could not read ${configPath} (${error.message}).`,
	);
	process.exit(0);
}

config.previews = config.previews || {};

// Binding types to mirror from the top-level config into the previews block.
// worker_loaders (the LOADER binding) is included so the plugin sandbox, which
// sandboxed plugins such as Contact Forms depend on, works on preview/staging
// deployments and not only on production. Without it, preview deploys omit the
// binding and the sandbox returns SANDBOX_NOT_AVAILABLE.
const bindingKeys = [
	"kv_namespaces",
	"d1_databases",
	"r2_buckets",
	"durable_objects",
	"images",
	"worker_loaders",
];

const mirrored = [];
for (const key of bindingKeys) {
	if (config[key] !== undefined) {
		config.previews[key] = config[key];
		mirrored.push(key);
	}
}

writeFileSync(configPath, JSON.stringify(config));
console.log(
	`[patch-preview-kv] Mirrored production bindings into previews config: ${mirrored.join(", ")}.`,
);
