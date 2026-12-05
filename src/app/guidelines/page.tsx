import type { Metadata } from "next";
import Link from "next/link";
import { TableOfContents } from "@/components/TableOfContents";
import { SITE_CONFIG } from "@/config/site";
import { ENCYCLOPEDIA_TAXONOMY } from "@/config/taxonomy";
import type { TocItem } from "@/types/article";

export const metadata: Metadata = {
  title: "Editorial Guidelines",
  description: `Wikipedia-inspired editorial rules, citation standards, link discipline, tone guidelines, and category taxonomy for ${SITE_CONFIG.title}.`,
};

const GUIDELINES_TOC: TocItem[] = [
  { id: "core-principles", text: "Core Principles", level: 2 },
  { id: "citations-and-verifiability", text: "Citations and Verifiability", level: 2 },
  { id: "inline-references", text: "Inline References in the Body", level: 3 },
  { id: "lead-section-citations", text: "Citation-Free Lead Sections", level: 3 },
  { id: "source-quality", text: "Source Quality", level: 3 },
  { id: "hyperlinks", text: "Hyperlinks and Cross-Referencing", level: 2 },
  { id: "structure-and-lead", text: "Article Structure and Lead", level: 2 },
  { id: "tone-and-neutrality", text: "Tone, Style, and Neutrality", level: 2 },
  { id: "infoboxes-and-media", text: "Infoboxes and Visual Media", level: 2 },
  { id: "category-system", text: "Category System", level: 2 },
  { id: "ai-assisted-workflow", text: "AI-Assisted Workflow", level: 2 },
];

export default function GuidelinesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[var(--border)] pb-6">
        <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Manual of Style &amp; Standards
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
          Editorial Guidelines
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
          {SITE_CONFIG.title} follows a clear, Wikipedia-inspired set of editorial standards designed
          to keep every entry neutral, verifiable, uncluttered, and well-organized as the
          encyclopedia expands.
        </p>
      </header>

      {/* Quick Summary Box */}
      <section
        aria-label="Key editorial rules summary"
        className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-5"
      >
        <h2 className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Essential Rules at a Glance
        </h2>
        <ol className="mt-3 grid gap-2 text-sm text-[var(--ink)] sm:grid-cols-2">
          <li>
            <strong>1. Cite every body claim:</strong> All factual statements, figures, dates, and
            quotes in the body must carry inline references.
          </li>
          <li>
            <strong>2. Clean lead sections:</strong> The opening lead may remain citation-free when
            every claim in it is fully supported and cited in the body.
          </li>
          <li>
            <strong>3. Avoid excessive hyperlinks:</strong> Link sparingly; never turn prose into a
            distracting &ldquo;sea of blue.&rdquo;
          </li>
          <li>
            <strong>4. Stay neutral and plain:</strong> Use dispassionate third-person prose free of
            hype, puffery, or unattributed opinions.
          </li>
          <li>
            <strong>5. One domain, one subcategory:</strong> File every entry inside the controlled
            taxonomy so organization scales cleanly.
          </li>
          <li>
            <strong>6. Label AI provenance honestly:</strong> Every entry states its verification
            status and links directly to primary sources.
          </li>
        </ol>
      </section>

      {/* Content + Sticky ToC */}
      <div className="mt-10 grid grid-cols-1 gap-10 xl:grid-cols-[210px_minmax(0,1fr)]">
        <TableOfContents items={GUIDELINES_TOC} hasReferences={false} variant="sidebar" />

        <div className="min-w-0">
          <TableOfContents items={GUIDELINES_TOC} hasReferences={false} variant="mobile" />

          <article className="article-prose max-w-[68ch]">
            <h2 id="core-principles">Core Principles</h2>
            <p>
              Inspired by Wikipedia&apos;s core content policies, every entry published on{" "}
              {SITE_CONFIG.title} is governed by four foundational principles:
            </p>
            <ul>
              <li>
                <strong>Neutral Point of View (NPOV):</strong> Describe subjects fairly,
                proportionately, and without editorial bias. When credible disagreement or debate
                exists, summarize the main perspectives neutrally rather than taking a side.
              </li>
              <li>
                <strong>Verifiability:</strong> Readers must be able to confirm every factual claim
                by checking an authoritative published source listed in the References section.
              </li>
              <li>
                <strong>No Original Research:</strong> Articles synthesize established public
                knowledge. Do not publish unpublished speculation, personal theories, or unverified
                calculations as encyclopedic fact.
              </li>
              <li>
                <strong>Transparent AI Provenance:</strong> AI tools are used openly to accelerate
                research structuring and drafting, never to bypass fact-checking. Every page
                explicitly displays its verification status directly under the title.
              </li>
            </ul>

            <h2 id="citations-and-verifiability">Citations and Verifiability</h2>

            <h3 id="inline-references">Inline References in the Body</h3>
            <p>
              Every non-trivial claim in the body of an article—dates, statistics, technical
              mechanisms, historical attributions, sales figures, awards, and quotations—must be
              supported by an inline numbered citation placed immediately after punctuation (for
              example, <code>sentence.[1]</code> or <code>sentence.[1][2]</code>).
            </p>
            <p>
              If a paragraph synthesizes multiple facts drawn from a single source, cite that source
              clearly so readers can always tell which reference backs which claim. Never leave an
              entire factual section uncited.
            </p>

            <h3 id="lead-section-citations">Citation-Free Lead Sections</h3>
            <p>
              Because the opening lead section exists solely to summarize the most important points
              of the article, <strong>the lead may remain free of inline citations</strong> whenever
              every claim it makes is thoroughly repeated and supported with inline citations in the
              body sections below.
            </p>
            <p>
              This keeps opening paragraphs effortless to read. Inline citations should still be
              placed in the lead in two exceptions: direct quotations appearing in the lead, or
              extraordinary/controversial statements that warrant immediate attribution.
            </p>

            <h3 id="source-quality">Source Quality</h3>
            <ul>
              <li>
                Prefer primary documents, peer-reviewed papers, official specifications, regulatory
                announcements, and reputable journalism with editorial oversight.
              </li>
              <li>
                Avoid relying on anonymous forums, self-published social posts, or circular
                summaries unless documenting a primary cultural quotation (such as an archival
                Usenet post).
              </li>
              <li>
                Record a clear title, canonical URL, publisher, and publication date for every
                entry in the frontmatter <code>references</code> list.
              </li>
            </ul>

            <h2 id="hyperlinks">Hyperlinks and Cross-Referencing</h2>
            <p>
              Readability suffers when prose is cluttered with dense clusters of colored links.{" "}
              {SITE_CONFIG.title} follows strict anti-overlinking discipline:
            </p>
            <ul>
              <li>
                <strong>No &ldquo;sea of blue&rdquo;:</strong> Only link a term when following that
                link meaningfully deepens a reader&apos;s understanding of the current sentence.
              </li>
              <li>
                <strong>Link once per context:</strong> For internal links to other{" "}
                {SITE_CONFIG.title} entries, link only on the first significant occurrence in the
                body—not repeatedly in every paragraph.
              </li>
              <li>
                <strong>Skip everyday terms:</strong> Do not link common English words, generic
                years or dates, major countries, or well-known general professions unless directly
                central to the subject.
              </li>
              <li>
                <strong>Keep external links in References:</strong> External sources belong in the
                numbered <em>References</em> section via inline citations (<code>[1]</code>), not as
                raw inline URLs scattered through prose.
              </li>
            </ul>

            <h2 id="structure-and-lead">Article Structure and Lead</h2>
            <ul>
              <li>
                <strong>Opening Definition:</strong> Begin with a plain, direct sentence stating
                what the subject is and why it is notable. Set the canonical subject name (and
                established alternate names) in <strong>bold</strong> on first mention.
              </li>
              <li>
                <strong>Concise Lead:</strong> Keep the lead to one to three paragraphs summarizing
                the full scope of the entry without introducing exclusive facts omitted from the
                body.
              </li>
              <li>
                <strong>Clean Heading Hierarchy:</strong> Organize the body using level-2 headings
                (<code>##</code>) for major themes and level-3 headings (<code>###</code>) for
                focused subtopics. Never skip heading levels, and avoid bloated one-sentence
                subsections.
              </li>
              <li>
                <strong>Tables and Quotes:</strong> Use Markdown tables when comparing structured
                attributes or chronologies clearly, and keep blockquotes brief, attributed, and
                cited.
              </li>
            </ul>

            <h2 id="tone-and-neutrality">Tone, Style, and Neutrality</h2>
            <ul>
              <li>
                <strong>Dispassionate Encyclopedic Voice:</strong> Write in clear, formal yet
                accessible third-person prose. Avoid first-person (&ldquo;we&rdquo;, &ldquo;I&rdquo;)
                and second-person (&ldquo;you&rdquo;) commentary.
              </li>
              <li>
                <strong>No Puffery or Hype:</strong> Replace promotional language (&ldquo;iconic
                masterpiece&rdquo;, &ldquo;groundbreaking genius&rdquo;, &ldquo;revolutionary&rdquo;)
                with concrete, verifiable facts, metrics, or attributed critical reception.
              </li>
              <li>
                <strong>No Weasel Words:</strong> Avoid vague attributions like &ldquo;some people
                say&rdquo; or &ldquo;experts agree.&rdquo; Name the specific institution, study, or
                publication—and cite it.
              </li>
              <li>
                <strong>Consistency:</strong> Use consistent date formatting, spelling conventions,
                and explicit units throughout an article.
              </li>
            </ul>

            <h2 id="infoboxes-and-media">Infoboxes and Visual Media</h2>
            <ul>
              <li>
                <strong>Summarize, Don&apos;t Invent:</strong> Every fact listed in an article&apos;s
                Infobox should reflect information already verified and cited in the article body.
              </li>
              <li>
                <strong>Keep Rows Concise:</strong> Favor crisp factual values (dates, creators,
                classifications, key components) over long sentences inside Infobox tables.
              </li>
              <li>
                <strong>Honest Captions:</strong> Include descriptive alt text and a concise caption
                clearly distinguishing archival photography from editorial or schematic
                illustrations.
              </li>
            </ul>

            <h2 id="category-system">Category System</h2>
            <p>
              To prevent sprawling, overlapping categories as the encyclopedia grows, every article
              uses a disciplined two-level hierarchy defined in{" "}
              <code>src/config/taxonomy.ts</code>:
            </p>
            <ol>
              <li>
                <strong>One Primary Category (Domain):</strong> Choose the single closest match from
                the eight core domains below.
              </li>
              <li>
                <strong>One Subcategory:</strong> Assign one focused subcategory inside that domain
                for clean grouping on category pages.
              </li>
              <li>
                <strong>Focused Tags (3–6):</strong> Add specific cross-cutting keywords (such as{" "}
                <code>Nobel Prize</code> or <code>Digital Culture</code>) to power search and
                related-article discovery across domains.
              </li>
            </ol>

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
                      <td className="font-medium whitespace-nowrap">
                        <Link href={`/category/${cat.slug}`}>{cat.name}</Link>
                      </td>
                      <td>{cat.description}</td>
                      <td>{cat.subcategories.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="ai-assisted-workflow">AI-Assisted Workflow</h2>
            <p>
              {SITE_CONFIG.title} is solo-edited via Git commits. AI models assist with structuring
              sections and accelerating synthesis, while the editor remains accountable for every
              factual claim, source link, and taxonomy assignment.
            </p>
            <p>
              Before publishing, every entry is checked against the automated validation script (
              <code>npm run check:content</code>) to confirm taxonomy compliance, reference
              integrity, and link discipline. Readers who spot an error or missing citation can use
              the <strong>Report an Error / Suggest a Fix</strong> button at the bottom of any
              article.
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}
