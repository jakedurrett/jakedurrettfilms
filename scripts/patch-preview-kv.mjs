// Patch the adapter-generated wrangler config so preview (branch) deployments
// bind the SESSION KV namespace with an explicit id.
//
// Why this exists:
// @astrojs/cloudflare auto-configures a KV binding named SESSION for Astro
// sessions and relies on Wrangler auto-provisioning the namespace at deploy
// time. That provisioning happens for production `wrangler deploy`, but not on
// the preview deployment path. The adapter also writes a separate `previews`
// block into dist/server/wrangler.json with SESSION listed by binding name
// only (no id), so preview deploys fail with:
//   binding SESSION of type kv_namespace must have a namespace_id specified [10021]
//
// Wrangler deploys via the redirect in .wrangler/deploy/config.json, which
// points at dist/server/wrangler.json, so patching that file is sufficient for
// every deploy command (wrangler preview, versions upload, deploy).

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

const topLevelSession = (config.kv_namespaces || []).find(
	(ns) => ns.binding === "SESSION",
);
const previewNamespaces = config.previews?.kv_namespaces;

if (topLevelSession?.id && Array.isArray(previewNamespaces)) {
	let patched = false;
	for (const ns of previewNamespaces) {
		if (ns.binding === "SESSION" && !ns.id) {
			ns.id = topLevelSession.id;
			ns.preview_id = topLevelSession.preview_id || topLevelSession.id;
			patched = true;
		}
	}
	if (patched) {
		writeFileSync(configPath, JSON.stringify(config));
		console.log(
			"[patch-preview-kv] Added SESSION namespace id to the previews config for preview deployments.",
		);
	} else {
		console.log("[patch-preview-kv] SESSION previews binding already has an id.");
	}
} else {
	console.log(
		"[patch-preview-kv] Nothing to patch (no top-level SESSION id or no previews block).",
	);
}
