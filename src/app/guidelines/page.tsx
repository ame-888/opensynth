import type { Metadata } from "next";
import Link from "next/link";
import { TableOfContents } from "@/components/TableOfContents";
import { SITE_CONFIG } from "@/config/site";
import { ENCYCLOPEDIA_TAXONOMY } from "@/config/taxonomy";
import type { TocItem } from "@/types/article";

export const metadata: Metadata = {
  title: "Editorial Guidelines",
  description: `Wikipedia-inspired editorial rules, solo inclusion discretion, citation standards, internal wikilink conventions, and category taxonomy for ${SITE_CONFIG.title}.`,
};

const GUIDELINES_TOC: TocItem[] = [
  { id: "core-principles", text: "Core Principles", level: 2 },
  { id: "inclusion-and-notability", text: "Inclusion and Notability", level: 2 },
  { id: "citations-and-verifiability", text: "Citations and Verifiability", level: 2 },
  { id: "inline-references", text: "Inline References in the Body", level: 3 },
  { id: "lead-section-citations", text: "Citation-Free Lead Sections", level: 3 },
  { id: "source-quality", text: "Source Quality", level: 3 },
  { id: "hyperlinks", text: "Hyperlinks and Wikilinks", level: 2 },
  { id: "structure-and-lead", text: "Article Structure and Lead", level: 2 },
  { id: "tone-and-neutrality", text: "Tone, Style, and Neutrality", level: 2 },
  { id: "infoboxes-and-media", text: "Infoboxes and Media", level: 2 },
  { id: "category-system", text: "Category System", level: 2 },
  { id: "ai-assisted-workflow", text: "AI-Assisted Workflow", level: 2 },
];

export default function GuidelinesPage() {
  return (
    <main id="top" className="mx-auto max-w-[1280px] px-4 pt-6 pb-8 sm:px-6 lg:px-8">
      {/* Header */}
      <header>
        <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
          Editorial Guidelines
        </h1>
        <p className="mt-2 text-xs text-[var(--ink-secondary)]">
          From {SITE_CONFIG.title}, the solo AI-accelerated encyclopedia · Manual of Style &amp;
          Policies
        </p>
      </header>

      {/* Content + Sticky Contents */}
      <div className="mt-6 grid grid-cols-1 gap-8 xl:grid-cols-[195px_minmax(0,1fr)]">
        <TableOfContents items={GUIDELINES_TOC} hasReferences={false} variant="sidebar" />

        <div className="min-w-0 max-w-[78ch]">
          <TableOfContents items={GUIDELINES_TOC} hasReferences={false} variant="mobile" />

          {/* Wikipedia-style Policy Summary Box */}
          <section
            aria-label="Key editorial rules summary"
            className="mb-6 border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 text-sm"
          >
            <div className="mb-2 font-bold text-[var(--ink)]">
              Summary of {SITE_CONFIG.title} Editorial Rules
            </div>
            <ol className="list-decimal space-y-1.5 pl-5 text-[var(--ink)]">
              <li>
                <strong>Editor decides notability:</strong> There are no deletion committees or
                bureaucratic notability thresholds—any topic the editor chooses may be included.
              </li>
              <li>
                <strong>Cite every body claim:</strong> All factual claims, dates, figures, and
                quotes in the body must be backed by inline numbered references.
              </li>
              <li>
                <strong>Clean lead sections:</strong> The opening lead may remain free of inline
                citations when every claim it states is fully supported and cited in the body.
              </li>
              <li>
                <strong>Useful hyperlinks without overlinking:</strong> Connect concepts via{" "}
                <code>[[Wikilink]]</code> on first meaningful mention, avoiding a &ldquo;sea of
                blue.&rdquo;
              </li>
              <li>
                <strong>Neutral, plain encyclopedic prose:</strong> Dispassionate third-person
                writing without promotional puffery or weasel words.
              </li>
              <li>
                <strong>Disciplined categorization:</strong> File every entry under one primary
                domain and one subcategory from the eight-domain taxonomy.
              </li>
            </ol>
          </section>

          <article className="article-prose">
            <h2 id="core-principles">Core Principles</h2>
            <p>
              {SITE_CONFIG.title} adapts the strongest parts of Wikipedia&apos;s manual of style
              for a solo-authored, read-only encyclopedia:
            </p>
            <ul>
              <li>
                <strong>Neutral Point of View (NPOV):</strong> Describe subjects fairly,
                proportionately, and without bias. Summarize notable perspectives neutrally rather
                than arguing a personal thesis.
              </li>
              <li>
                <strong>Verifiability:</strong> Readers should be able to verify factual claims by
                checking published sources cited in the References section.
              </li>
              <li>
                <strong>No Original Research:</strong> Synthesize documented public knowledge rather
                than inventing unverified claims.
              </li>
              <li>
                <strong>Transparent AI Provenance:</strong> AI tools are used openly to accelerate
                research drafting and formatting, paired with explicit verification status labels on
                every article.
              </li>
            </ul>

            <h2 id="inclusion-and-notability">Inclusion and Notability</h2>
            <p>
              One deliberate departure from Wikipedia is notability policy. On {SITE_CONFIG.title},{" "}
              <strong>
                the solo editor (<code>@{SITE_CONFIG.author}</code>) decides what is notable or
                worth documenting—anything may be included.
              </strong>
            </p>
            <p>
              Whether a subject is a major scientific breakthrough, a cult video game, an obscure
              piece of internet folklore, a niche technical protocol, or a personal-interest topic,
              it belongs on {SITE_CONFIG.title} if the editor chooses to write it. Freedom of topic
              selection does not relax writing standards: every included article still strives for
              clear prose, neutral tone, and verifiable citations.
            </p>

            <h2 id="citations-and-verifiability">Citations and Verifiability</h2>

            <h3 id="inline-references">Inline References in the Body</h3>
            <p>
              Every factual statement, date, statistic, technical mechanism, attribution, or direct
              quotation in the body of an article should be supported by an inline numbered citation
              placed immediately after punctuation (for example, <code>sentence.[1]</code> or{" "}
              <code>sentence.[1][2]</code>). Never leave factual body sections unsourced.
            </p>

            <h3 id="lead-section-citations">Citation-Free Lead Sections</h3>
            <p>
              Following Wikipedia&apos;s lead-citation convention (<code>MOS:LEADCITE</code>), the
              opening lead section summarizes the most important points of the body and{" "}
              <strong>may remain free of inline citations</strong> whenever every claim in the lead
              is restated and thoroughly cited in the body sections below.
            </p>
            <p>
              Exceptions where citations should still appear directly in the lead include verbatim
              quotations or extraordinary/controversial statements that benefit from immediate
              attribution.
            </p>

            <h3 id="source-quality">Source Quality</h3>
            <ul>
              <li>
                Prefer primary sources, peer-reviewed papers, official specifications, developer or
                institutional announcements, and established journalism.
              </li>
              <li>
                Document title, URL, publisher, and publication date for every reference in article
                frontmatter so citations render cleanly and remain auditable.
              </li>
            </ul>

            <h2 id="hyperlinks">Hyperlinks and Wikilinks</h2>
            <p>
              Internal links connect the encyclopedia into a web of related concepts.{" "}
              {SITE_CONFIG.title} supports classic Wikipedia <code>[[Wikilink]]</code> syntax inside
              Markdown articles:
            </p>
            <ul>
              <li>
                <strong>Syntax:</strong> Write <code>[[Article Title]]</code> or{" "}
                <code>[[Article Title|custom display text]]</code>.
              </li>
              <li>
                <strong>Blue links vs. red links:</strong> Links pointing to an existing article
                render as classic <span className="text-[var(--link)] font-medium">blue links</span>
                . Links pointing to a concept that does not yet have an entry render as{" "}
                <span className="text-[var(--redlink)] font-medium">red links</span>—automatically
                turning blue the moment that article is added and published.
              </li>
              <li>
                <strong>Avoid excessive hyperlinks (<code>MOS:OVERLINK</code>):</strong> Link
                significant concepts, people, works, and technical terms on their{" "}
                <strong>first relevant mention</strong> so readers can explore connected ideas
                without drowning prose in a &ldquo;sea of blue.&rdquo; Do not link everyday words,
                generic calendar years, or repeat the same link paragraph after paragraph.
              </li>
              <li>
                <strong>External URLs belong in References:</strong> Keep external links in the
                numbered References list via inline citations rather than scattering raw external
                hyperlinks through body text.
              </li>
            </ul>

            <h2 id="structure-and-lead">Article Structure and Lead</h2>
            <ul>
              <li>
                <strong>Opening Definition:</strong> Begin with a direct sentence defining the
                subject and bolding its canonical title (and common alternate names) on first
                mention.
              </li>
              <li>
                <strong>Concise Lead:</strong> Keep the lead to one to three paragraphs summarizing
                the entire entry without introducing claims omitted from the body.
              </li>
              <li>
                <strong>Clean Section Hierarchy:</strong> Use <code>##</code> (H2) for major
                sections and <code>###</code> (H3) for subsections; avoid skipped heading levels or
                fragmented single-sentence sections.
              </li>
            </ul>

            <h2 id="tone-and-neutrality">Tone, Style, and Neutrality</h2>
            <ul>
              <li>
                <strong>Plain Third-Person Voice:</strong> Write clearly and dispassionately in
                third person, avoiding &ldquo;we&rdquo;, &ldquo;I&rdquo;, or conversational asides.
              </li>
              <li>
                <strong>No Puffery or Weasel Words:</strong> Replace hype (&ldquo;revolutionary
                masterpiece&rdquo;) and vague attribution (&ldquo;many critics say&rdquo;) with
                concrete, cited facts or specifically attributed commentary.
              </li>
              <li>
                <strong>Consistency:</strong> Use consistent date formats, spelling, and units
                within every entry.
              </li>
            </ul>

            <h2 id="infoboxes-and-media">Infoboxes and Media</h2>
            <ul>
              <li>
                <strong>Canonical Visuals First:</strong> Use authentic, directly relevant images—
                such as official cover art, real scientific diagrams, or historical photographs—
                rather than generic filler imagery.
              </li>
              <li>
                <strong>Body-Verified Facts Only:</strong> Every fact listed in an Infobox should
                reflect details verified and cited in the article body.
              </li>
              <li>
                <strong>Clear Captions:</strong> Provide concise, factual captions identifying what
                the image depicts and its origin or creator where applicable.
              </li>
            </ul>

            <h2 id="category-system">Category System</h2>
            <p>
              To stay cleanly organized as the encyclopedia expands, every article is assigned to
              one primary domain and one subcategory defined in{" "}
              <code>src/config/taxonomy.ts</code>, supplemented by 3–6 cross-cutting tags:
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

            <h2 id="ai-assisted-workflow">AI-Assisted Workflow</h2>
            <p>
              Articles live as version-controlled Markdown files under{" "}
              <code>/content/articles/</code>. AI assists with drafting and structuring, while human
              review verifies facts, references, and taxonomy placement. Before pushing, run{" "}
              <code>npm run check:content</code> to verify frontmatter, taxonomy validity, citation
              integrity, and link balance.
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}
