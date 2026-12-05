/**
 * Central site configuration.
 *
 * Change `SITE_TITLE` here to rename the entire encyclopedia across
 * navigation, page titles, metadata, footer, and the About manifesto.
 */
export const SITE_TITLE = "OpenSynth";

export const SITE_CONFIG = {
  /** Primary encyclopedia name (single source of truth). */
  title: SITE_TITLE,

  /** Short subtitle displayed beneath the brand mark and on the homepage. */
  tagline:
    "A solo-authored, read-only, proudly AI-accelerated encyclopedia built for clarity, verifiable sources, and zero bureaucracy.",

  /** Meta description for search engines and social previews. */
  description:
    "A fast, static-first personal encyclopedia pairing AI-accelerated synthesis with human verification and numbered primary sources.",

  /** Solo editor / publisher handle. */
  author: "ame-888",

  /** GitHub repository in `owner/repo` format. */
  githubRepo: "ame-888/opensynth",

  /** Full GitHub repository URL. */
  githubUrl: "https://github.com/ame-888/opensynth",

  /** Canonical production site URL (automatically falls back to Vercel URL). */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://opensynth.vercel.app"),

  /**
   * Reader feedback configuration for the "Report an Error / Suggest a Fix" button.
   *
   * - mode: "github-issue" opens a pre-filled GitHub Issue on `githubRepo`.
   * - mode: "form-endpoint" opens an inline modal that POSTs JSON to a
   *   Formspree (`https://formspree.io/f/your-id`) or Web3Forms
   *   (`https://api.web3forms.com/submit`) endpoint.
   */
  feedback: {
    mode: "github-issue" as "github-issue" | "form-endpoint",
    /** Optional Formspree or Web3Forms endpoint when `mode` is `"form-endpoint"`. */
    formEndpoint: process.env.NEXT_PUBLIC_FEEDBACK_FORM_ENDPOINT || "",
    /** Optional Web3Forms public access key (only used if posting to Web3Forms). */
    web3FormsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
    /** Label applied to pre-filled GitHub issues. */
    issueLabels: "article-feedback",
  },
} as const;
