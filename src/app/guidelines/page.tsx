import type { Metadata } from "next";
import Link from "next/link";
import { TableOfContents } from "@/components/TableOfContents";
import { NOTABILITY_TIERS, QUALITY_TIERS } from "@/config/classification";
import { SITE_CONFIG } from "@/config/site";
import { ENCYCLOPEDIA_TAXONOMY } from "@/config/taxonomy";
import type { TocItem } from "@/types/article";

export const metadata: Metadata = {
  title: "Editorial Guidelines",
  description: `Editorial standards, human readability rules, citation policies, 5-grade quality scale, 6-tier notability scale, and domain taxonomy for ${SITE_CONFIG.title}.`,
};

const GUIDELINES_TOC: TocItem[] = [
  { id: "core-principles", text: "Core principles", level: 2 },
  { id: "publication-quality", text: "Publication quality", level: 2 },
  { id: "readability", text: "Human readability", level: 2 },
  { id: "headings", text: "Concise headings", level: 3 },
  { id: "prose-first", text: "Prose over tables and lists", level: 3 },
  { id: "citations", text: "Citations and sourcing", level: 2 },
  { id: "hyperlinks", text: "Internal links", level: 2 },
  { id: "classification", text: "Classification", level: 2 },
  { id: "quality-grades", text: "Quality grades", level: 3 },
  { id: "notability-tiers", text: "Notability tiers", level: 3 },
  { id: "category-system", text: "Domains", level: 2 },
  { id: "infoboxes", text: "Infoboxes and media", level: 2 },
];

export default function GuidelinesPage() {
  return (
    <main id="top" className="mx-auto max-w-[1280px] px-4 pt-6 pb-8 sm:px-6 lg:px-8">
      <header>
        <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
          Editorial Guidelines
        </h1>
        <p className="mt-2 text-xs text-[var(--ink-secondary)]">
          From {SITE_CONFIG.title} · Manual of Style &amp; Policies
        </p>
      </header>

      <div className="mt-6 grid grid-cols-1 gap-8 xl:grid-cols-[195px_minmax(0,1fr)]">
        <TableOfContents items={GUIDELINES_TOC} hasReferences={false} variant="sidebar" />

        <div className="min-w-0 max-w-[78ch]">
          <TableOfContents items={GUIDELINES_TOC} hasReferences={false} variant="mobile" />

          <section
            aria-label="Key editorial rules summary"
            className="mb-6 border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 text-sm"
          >
            <div className="mb-2 font-bold text-[var(--ink)]">
              Summary of {SITE_CONFIG.title} Editorial Rules
            </div>
            <ol className="list-decimal space-y-1.5 pl-5 text-[var(--ink)]">
              <li>
                Review every article for coverage, accuracy, and readability before publication.
              </li>
              <li>
                <strong>Write for humans first:</strong> Favor natural, flowing third-person prose
                over unnecessary tables, bullet lists, or verbose headings.
              </li>
              <li>
                <strong>Editor decides inclusion:</strong> Any topic worth documenting may be
                included, classified transparently by reach from Cornerstone to Curio.
              </li>
              <li>
                <strong>Cite every body claim:</strong> Back factual statements, figures, and
                quotations with inline numbered references pointing to live primary sources.
              </li>
              <li>
                <strong>Keep leads uncluttered:</strong> Open with a crisp 1–3 paragraph lead free
                of inline citations whenever every claim is restated and cited in the body.
              </li>
              <li>
                <strong>Link selectively:</strong> Use <code>[[Wikilink]]</code> on first meaningful
                mention only and cap new red links at three per article.
              </li>
              <li>
                <strong>Classify cleanly:</strong> Assign one domain, one subcategory, one quality
                grade, one notability tier, and 3–6 tags.
              </li>
            </ol>
          </section>

          <article className="article-prose">
            <h2 id="core-principles">Core principles</h2>
            <p>
              {SITE_CONFIG.title} adapts the strongest conventions of reference publishing for a
              solo-authored, read-only encyclopedia. Every article aims for a{" "}
              <strong>Neutral Point of View (NPOV)</strong>, presenting documented perspectives
              fairly without promotional puffery, personal thesis-making, or weasel words. Every
              factual statement must be <strong>verifiable</strong> from published sources listed in
              the article&apos;s References section, with <strong>no original research</strong> and
              no fabricated dates, quotes, or URLs.
            </p>
            <p>
              Unlike committee-run wikis, there is no notability gatekeeping: the editor alone
              chooses what subjects belong in the encyclopedia. Freedom of topic selection never
              relaxes writing, neutrality, or citation standards.
            </p>

            <h2 id="publication-quality">Publication quality</h2>
            <p>
              Every entry must stand on its own for a reader unfamiliar with the subject.
              Research the reader&apos;s likely questions and answer them with relevant context,
              concrete examples, and reliable sources. Let the subject and available evidence
              determine the article&apos;s length and structure.
            </p>
            <p>
              Read the full entry before publication. Confirm that the lead reflects the body,
              each section contributes to the explanation, and the cited sources support the
              claims. Check each article individually, including entries written in batches or
              created to resolve red links.
            </p>

            <h2 id="readability">Human readability</h2>
            <p>
              Articles are written to be read by people from start to finish, not parsed like a
              database dump. Open with a direct sentence defining the subject and bolding its
              canonical title on first mention, followed by a concise lead of one to three
              paragraphs summarizing the article&apos;s scope. Write in plain, dispassionate third
              person with consistent date formats, spelling, and units throughout.
            </p>

            <h3 id="headings">Concise headings</h3>
            <p>
              Keep <code>##</code> section titles and <code>###</code> subsection titles short,
              scannable, and direct—ideally one to three words in clean sentence case (such as{" "}
              <em>History</em>, <em>Gameplay</em>, <em>Development</em>, <em>Reception</em>, or{" "}
              <em>Deep-sky objects</em>). Avoid long compound headings like{" "}
              <em>Development and Post-Launch Expansions</em> or{" "}
              <em>Themes, Content Warnings, and Reception</em>; split distinct topics into separate
              concise sections instead.
            </p>

            <h3 id="prose-first">Prose over tables and lists</h3>
            <p>
              Default to connected, well-paced paragraphs. Avoid inserting Markdown tables or
              bulleted lists when the same facts read more naturally as prose—especially two-column
              attribute tables, short timelines, or bold-lead-in bullet summaries. Reserve tables and
              lists strictly for genuinely structured or dense comparative data that prose would
              obscure.
            </p>

            <h2 id="citations">Citations and sourcing</h2>
            <p>
              Place inline numbered citations immediately after punctuation in body sections (for
              example, <code>sentence.[1]</code> or <code>sentence.[1][2]</code>). Following
              Wikipedia&apos;s lead convention (<code>MOS:LEADCITE</code>), the opening lead stays
              citation-free provided every factual claim in the lead is restated and cited in the
              body; direct quotes or extraordinary claims in the lead remain exceptions requiring
              immediate attribution.
            </p>
            <p>
              Prefer primary sources, peer-reviewed papers, official specifications or institutional
              records, and established journalism. Every frontmatter reference entry must include{" "}
              <code>title</code>, a live HTTP 2xx/3xx <code>url</code>, <code>publisher</code>, and{" "}
              <code>date</code>, matching inline citations one-to-one with no raw external URLs in
              article body text.
            </p>

            <h2 id="hyperlinks">Internal links</h2>
            <p>
              Connect related topics with classic <code>[[Article Title]]</code> or{" "}
              <code>[[Article Title|display text]]</code> syntax on their first meaningful mention
              only (<code>MOS:OVERLINK</code>). Links to published entries render in{" "}
              <span className="font-medium text-[var(--link)]">blue</span>, while links to unwritten
              subjects render in <span className="font-medium text-[var(--redlink)]">red</span> and
              turn blue automatically once published. Introduce at most three new red links per
              article, and avoid linking everyday words or bare calendar years.
            </p>

            <h2 id="classification">Classification</h2>
            <p>
              Every entry is evaluated on two independent editorial scales defined in{" "}
              <code>src/config/classification.ts</code>: five <strong>Quality</strong> grades
              measuring completeness and writing craft, and six <strong>Notability</strong> tiers
              mapping cultural or historical reach.
            </p>

            <h3 id="quality-grades">Quality grades</h3>
            <div className="article-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Grade</th>
                    <th>Role</th>
                    <th>Standard</th>
                  </tr>
                </thead>
                <tbody>
                  {QUALITY_TIERS.map((tier) => (
                    <tr key={tier.slug}>
                      <td className="font-semibold whitespace-nowrap">
                        <Link href={`/categories?view=quality&tier=${tier.slug}`}>{tier.name}</Link>
                      </td>
                      <td className="whitespace-nowrap">{tier.tagline}</td>
                      <td>{tier.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 id="notability-tiers">Notability tiers</h3>
            <div className="article-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Tier</th>
                    <th>Reach</th>
                    <th>Scope</th>
                  </tr>
                </thead>
                <tbody>
                  {NOTABILITY_TIERS.map((tier) => (
                    <tr key={tier.slug}>
                      <td className="font-semibold whitespace-nowrap">
                        <Link href={`/categories?view=notability&tier=${tier.slug}`}>
                          {tier.name}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap">{tier.tagline}</td>
                      <td>{tier.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="category-system">Domains</h2>
            <p>
              Every article is assigned to one primary domain and one matching subcategory defined
              in <code>src/config/taxonomy.ts</code>, supplemented by 3–6 cross-cutting tags:
            </p>

            <div className="article-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Domain</th>
                    <th>Scope</th>
                    <th>Subcategories</th>
                  </tr>
                </thead>
                <tbody>
                  {ENCYCLOPEDIA_TAXONOMY.map((cat) => (
                    <tr key={cat.slug}>
                      <td className="font-semibold whitespace-nowrap">
                        <Link href={`/category/${cat.slug}`}>{cat.name}</Link>
                      </td>
                      <td>{cat.description}</td>
                      <td>{cat.subcategories.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="infoboxes">Infoboxes and media</h2>
            <p>
              Give every new article an infobox with facts verified and cited in its body. Use
              a relevant photograph, official artwork, or explanatory figure where suitable.
              Include descriptive alt text, a factual caption, and a linked credit with the
              applicable license.
            </p>
            <p>
              When ratings help explain a work&apos;s reception, add a review-score box. Keep
              each outlet&apos;s original scale, identify the platform or edition when it matters,
              and cite each rating. Check the rendered article before publication. Before
              committing new or updated articles, run{" "}
              <code>npm run check:content</code> and <code>npm run check:citations</code> to confirm
              zero errors.
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}
