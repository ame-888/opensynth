import GithubSlugger from "github-slugger";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { slugify } from "@/lib/format";
import type { ArticleReference, TocItem } from "@/types/article";

interface HastText {
  type: "text";
  value: string;
}

interface HastElement {
  type: "element";
  tagName: string;
  properties: Record<string, unknown>;
  children: HastNode[];
}

interface HastRoot {
  type: "root";
  children: HastNode[];
}

type HastNode = HastElement | HastText | { type: string; children?: HastNode[]; value?: string };

function isElement(node: HastNode): node is HastElement {
  return node.type === "element";
}

function isText(node: HastNode): node is HastText {
  return node.type === "text";
}

function extractText(node: HastNode): string {
  if (isText(node)) return node.value;
  if ("children" in node && Array.isArray(node.children)) {
    return node.children.map(extractText).join("");
  }
  return "";
}

export interface RenderedMarkdown {
  html: string;
  toc: TocItem[];
  citedReferenceIndices: number[];
}

const SKIP_INLINE_TAGS = new Set(["code", "pre", "a", "h1", "h2", "h3", "h4", "h5", "h6", "sup"]);

export async function renderArticleMarkdown(
  markdown: string,
  references: ArticleReference[],
  knownSlugs: Set<string> = new Set()
): Promise<RenderedMarkdown> {
  const toc: TocItem[] = [];
  const slugger = new GithubSlugger();
  const refMap = new Map<number, ArticleReference>();
  for (const ref of references) {
    refMap.set(ref.index, ref);
  }
  const citeOccurrences = new Map<number, number>();
  const citedSet = new Set<number>();

  // Combined matcher for [[Target]] / [[Target|Display]] wikilinks AND [1] inline citations
  const INLINE_TOKEN_REGEX = /\[\[([^[\]|]+?)(?:\|([^[\]]+?))?\]\]|\[(\d+)\]/g;

  function processInlineTokensInChildren(parent: HastElement) {
    const nextChildren: HastNode[] = [];

    for (const child of parent.children) {
      if (isText(child) && child.value.includes("[")) {
        INLINE_TOKEN_REGEX.lastIndex = 0;
        let lastIndex = 0;
        let match: RegExpExecArray | null;
        let replaced = false;

        while ((match = INLINE_TOKEN_REGEX.exec(child.value)) !== null) {
          const wikiTarget = match[1];
          const wikiDisplay = match[2];
          const citationDigits = match[3];

          if (wikiTarget !== undefined) {
            const targetTitle = wikiTarget.trim();
            const label = (wikiDisplay ?? wikiTarget).trim();
            const targetSlug = slugify(targetTitle);

            if (!targetTitle || !label) continue;

            replaced = true;
            if (match.index > lastIndex) {
              nextChildren.push({
                type: "text",
                value: child.value.slice(lastIndex, match.index),
              });
            }

            const exists = knownSlugs.has(targetSlug);
            const wikiLinkNode: HastElement = {
              type: "element",
              tagName: "a",
              properties: exists
                ? {
                    href: `/article/${targetSlug}`,
                    className: ["wiki-link"],
                  }
                : {
                    href: `/missing?topic=${encodeURIComponent(targetTitle)}`,
                    className: ["wiki-redlink"],
                    title: `${targetTitle} (page does not exist yet)`,
                  },
              children: [{ type: "text", value: label }],
            };

            nextChildren.push(wikiLinkNode);
            lastIndex = match.index + match[0].length;
            continue;
          }

          if (citationDigits !== undefined) {
            const refNumber = Number(citationDigits);
            const ref = refMap.get(refNumber);
            if (!ref) continue;

            replaced = true;
            if (match.index > lastIndex) {
              nextChildren.push({
                type: "text",
                value: child.value.slice(lastIndex, match.index),
              });
            }

            const count = (citeOccurrences.get(refNumber) ?? 0) + 1;
            citeOccurrences.set(refNumber, count);
            citedSet.add(refNumber);

            const citeAnchorId = count === 1 ? `cite-${refNumber}` : `cite-${refNumber}-${count}`;
            const citationNode: HastElement = {
              type: "element",
              tagName: "sup",
              properties: {
                className: ["citation-sup"],
              },
              children: [
                {
                  type: "element",
                  tagName: "a",
                  properties: {
                    href: `#ref-${refNumber}`,
                    id: citeAnchorId,
                    className: ["citation-link"],
                    "data-ref-index": String(refNumber),
                    "aria-label": `Citation ${refNumber}: ${ref.title}`,
                  },
                  children: [{ type: "text", value: `[${refNumber}]` }],
                },
              ],
            };

            nextChildren.push(citationNode);
            lastIndex = match.index + match[0].length;
          }
        }

        if (replaced) {
          if (lastIndex < child.value.length) {
            nextChildren.push({
              type: "text",
              value: child.value.slice(lastIndex),
            });
          }
          continue;
        }
      }

      if (isElement(child)) {
        transformElement(child);
      }
      nextChildren.push(child);
    }

    parent.children = nextChildren;
  }

  function transformElement(node: HastElement) {
    if (node.tagName === "h2" || node.tagName === "h3") {
      const headingText = extractText(node).trim();
      const id = slugger.slug(headingText || "section");
      node.properties = {
        ...node.properties,
        id,
      };
      toc.push({
        id,
        text: headingText,
        level: node.tagName === "h2" ? 2 : 3,
      });

      node.children.push({
        type: "element",
        tagName: "a",
        properties: {
          href: `#${id}`,
          className: ["heading-anchor"],
          "aria-label": `Permalink to ${headingText}`,
        },
        children: [{ type: "text", value: "#" }],
      });
      return;
    }

    if (node.tagName === "a") {
      const href = typeof node.properties?.href === "string" ? node.properties.href : "";
      if (/^https?:\/\//i.test(href)) {
        node.properties = {
          ...node.properties,
          target: "_blank",
          rel: "noopener noreferrer",
        };
      }
    }

    if (!SKIP_INLINE_TAGS.has(node.tagName)) {
      processInlineTokensInChildren(node);
    } else {
      for (const child of node.children) {
        if (isElement(child)) {
          transformElement(child);
        }
      }
    }
  }

  function wrapTables(container: HastRoot | HastElement) {
    const wrapped: HastNode[] = [];
    for (const child of container.children) {
      if (isElement(child) && child.tagName === "table") {
        wrapped.push({
          type: "element",
          tagName: "div",
          properties: { className: ["article-table-wrap"] },
          children: [child],
        });
      } else {
        if (isElement(child)) {
          wrapTables(child);
        }
        wrapped.push(child);
      }
    }
    container.children = wrapped;
  }

  const encyclopediaPlugin = () => (tree: HastRoot) => {
    for (const child of tree.children) {
      if (isElement(child)) {
        transformElement(child);
      }
    }
    wrapTables(tree);
  };

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(encyclopediaPlugin)
    .use(rehypeStringify)
    .process(markdown);

  return {
    html: String(file),
    toc,
    citedReferenceIndices: Array.from(citedSet).sort((a, b) => a - b),
  };
}
