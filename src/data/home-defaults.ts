/**
 * Canonical default content for the Home page.
 *
 * This is the single place the page keeps default copy, media paths, and SEO
 * values. The CMS "Home" entry overrides every value here at runtime; these
 * defaults are used only for a field the entry leaves empty, or if the `home`
 * collection has not been applied to an environment's database yet, so the page
 * can never render blank. The page itself no longer carries any inline copy, so
 * there is one definition to keep aligned with the seed content, not a wall of
 * literals scattered through the template that can drift out of sync.
 *
 * Media note: the three brand images (portrait, reel poster, Open Graph card)
 * and the film/Instagram stills ship as committed assets under `public/`. When
 * a matching image is uploaded to the CMS media library, the entry's `.url`
 * wins and the committed asset is no longer used.
 */

export interface Strength {
	title: string;
	body: string;
}

export interface Film {
	caption: string;
	video: string;
	poster: string;
}

export const HOME_DEFAULTS = {
	// Hero
	heroHeading:
		"Hi, I’m Jake Durrett, a creative director and brand strategist based in Birmingham, Michigan.",

	// Current Creative
	ccHeading:
		"After almost two decades in the agency world building brands for everyone from technology firms to global financial institutions, I founded Current Creative Company.",
	ccBody:
		"Current Creative is a strategic branding and design studio for mission-driven institutions, the museums, schools, libraries, nonprofits, and founders building things that matter. It pairs brand strategy and design with something most studios cannot offer, which is the ability to build the AI-enabled systems a small team needs to run like a large one. The studio builds the brand and the operating system behind it, so the work still looks and sounds like real brand work rather than automation. Current Creative runs on the same systems it builds, which is the clearest proof they work.\n\nIf you have a brand that needs real strategy and a team that can build it, that is where we should talk.",
	ccImage: "/assets/img/jake-portrait.webp",
	ccImageAlt: "Jake Durrett, creative director and brand strategist",
	ccButtonLabel: "Visit Current Creative Company",
	ccButtonUrl: "https://currentcreativecompany.com",

	// Strengths
	strengthsHeading: "What I’m good at",
	strengths: [
		{
			title: "Design and brand systems",
			body: "Builds complete brand systems from positioning through identity, messaging, and web, and is experienced in Figma and UI/UX design with a primary focus on system architecture and wireframing.",
		},
		{
			title: "Web and front-end build",
			body: "Proficient in HTML, jQuery, and CSS, with strong skills in ADA-compliant design, SEO, content best practices, QA, and user testing.",
		},
		{
			title: "Production and cinematography",
			body: "Highly proficient with professional cinema systems, including RED, ARRI, Sony, and Canon, broadcast systems, lighting design, and location audio, and an expert in the Adobe Creative Suite with exceptional skills in Premiere Pro, Photoshop, Illustrator, InDesign, and Lightroom.",
		},
		{
			title: "Technical leadership and systems",
			body: "Production-focused project management with an eye on the big picture, designing functional businesses and implementing the workplace platforms and AI-enabled systems a small team needs to run like a large one.",
		},
	] as Strength[],

	// Reel
	reelPoster: "/assets/img/reel-poster.webp",
	reelYouTubeId: "fDuX0oy5fVE",
	reelAlt: "Jake Durrett reel",

	// Outside the studio
	outsideHeading:
		"Outside the studio, I enjoy exploring the world with my wife and two young daughters and capturing it along the way.",
	outsideBody:
		"I spent years as a producer and cinematographer, and I’ve never put the camera down. On days off, you’ll find me mostly shooting timelapses, long exposures, and whatever I find when I travel. I post the ongoing work to my personal Instagram at @jakedurrettfilms.",
	films: [
		{ caption: "Northern Michigan", video: "/assets/video/grayling-v2.mp4", poster: "/assets/img/films/northern-michigan.webp" },
		{ caption: "Sierra Foothills", video: "/assets/video/murphys.mp4", poster: "/assets/img/films/sierra-foothills.webp" },
		{ caption: "Joshua Tree", video: "/assets/video/joshuatree.mp4", poster: "/assets/img/films/joshua-tree.webp" },
		{ caption: "Milky Way", video: "/assets/video/meteor.mp4", poster: "/assets/img/films/milky-way.webp" },
	] as Film[],

	// Instagram
	instagramLabel: "From Instagram",
	instagramHandle: "@jakedurrettfilms",
	instagramUrl: "https://www.instagram.com/jakedurrettfilms",
	instagramFeedUrl: "https://feeds.behold.so/nVoN0zQQfjylO0kYmdEU",
	// Static crops shown only if the live Behold feed is unreachable.
	instagramTiles: Array.from({ length: 8 }, (_, i) => `/assets/img/ig/ig${i + 1}.webp`),

	// Contact
	contactHeading: "Get in touch",
	contactLead: "Let’s talk about what you’re making.",
	contactPhone: "415-412-6424",
	contactEmail: "jake@jakedurrett.com",

	// SEO / structured data. The business address (Current Creative's studio)
	// feeds the ProfessionalService / local-business schema.
	jobTitle: "Creative Director and Brand Strategist",
	schemaLocation: "Birmingham, Michigan",
	schemaStreet: "33717 Woodward Ave, Suite 526",
	schemaPostalCode: "48009",
	schemaCountry: "US",
	// Profile links for schema.org sameAs. Lives separately from the header nav
	// (Settings -> Social), so Facebook appears here for search engines without
	// being added to the visible navigation.
	schemaSameAs: [
		"https://www.linkedin.com/in/jakedurrett",
		"https://www.instagram.com/jakedurrettfilms",
		"https://www.facebook.com/jakedurrettfilms",
	],
	ogImage: "/assets/img/og-default.jpg",
} as const;

export type HomeDefaults = typeof HOME_DEFAULTS;
