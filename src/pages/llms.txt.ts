import type { APIRoute } from "astro";
import { getEmDashEntry } from "emdash";

// Serves /llms.txt from the editable `llms_txt` field on the Home entry, so the
// AI-crawler summary is managed entirely in the CMS.
export const GET: APIRoute = async () => {
	let body = "";
	try {
		const { entry } = await getEmDashEntry("home", "home");
		const value = (entry?.data as Record<string, unknown> | undefined)?.llms_txt;
		if (typeof value === "string") body = value;
	} catch {
		/* fall through to the minimal default */
	}

	const text =
		body.trim().length > 0
			? body
			: "# Jake Durrett\n\n> Creative director and brand strategist, founder of Current Creative Company.\n";

	return new Response(text, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=600",
		},
	});
};
