import { defineMiddleware } from "astro:middleware";

// Adds HTTP Strict Transport Security to every response. EmDash already sets
// X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and
// Permissions-Policy; this fills in the one transport-security header it does
// not. Content-Security-Policy is intentionally not set here: a correct policy
// has to be built against this site's exact sources (fonts, the YouTube embed,
// the Instagram feed, inline scripts) and the admin, and is added separately
// once verified.
//
// includeSubDomains covers www and docs (both served over HTTPS). Any future
// subdomain must also be HTTPS for the length of max-age.
const HSTS = "max-age=31536000; includeSubDomains";

export const onRequest = defineMiddleware(async (_context, next) => {
	const response = await next();
	if (!response.headers.has("Strict-Transport-Security")) {
		response.headers.set("Strict-Transport-Security", HSTS);
	}
	return response;
});
