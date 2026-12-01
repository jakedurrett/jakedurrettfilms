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

	const fallback = [
		"# Jake Durrett",
		"",
		"> Creative director and brand strategist in Birmingham, Michigan, and founder of Current Creative Company, a strategic branding and design studio for mission-driven institutions.",
		"",
		"This is the personal site of Jake Durrett. It covers his work in brand strategy, identity systems, and film and production, along with how to get in touch.",
		"",
		"## Links",
		"",
		"- [Home](https://jakedurrett.com/): Portfolio, background, and current work.",
		"- [Current Creative Company](https://currentcreativecompany.com/): The strategic branding and design studio Jake founded.",
		"- [LinkedIn](https://www.linkedin.com/in/jakedurrett): Professional background and work history.",
		"- [Instagram](https://www.instagram.com/jakedurrettfilms): Recent film and photography work.",
		"- [Email](mailto:jake@jakedurrett.com): Reach Jake about brand, design, or production work.",
		"",
	].join("\n");

	const text = body.trim().length > 0 ? body : fallback;

	return new Response(text, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=600",
		},
	});
};
