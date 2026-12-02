import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import react from "@astrojs/react";
import { d1, r2, sandbox } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	// Astro route caching, backed by Cloudflare's Workers Cache. Without a
	// provider set here, Astro.cache.enabled is false and every page's
	// Astro.cache.set(cacheHint) call is a no-op, so no route is ever cached.
	// With it, content routes are cached at the edge and invalidated on publish
	// via Cache-Tag headers, so a GET hit never re-renders or touches D1.
	cache: {
		provider: cacheCloudflare(),
	},
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
			sandboxRunner: sandbox(),
		}),
	],
	devToolbar: { enabled: false },
});
