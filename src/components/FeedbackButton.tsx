"use client";

import { CheckCircle2, ExternalLink, Flag, Send, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/config/site";

interface FeedbackButtonProps {
  articleTitle: string;
  articleSlug: string;
  lastUpdated: string;
}

function buildGithubIssueUrl(params: {
  articleTitle: string;
  articleSlug: string;
  articleUrl: string;
  lastUpdated: string;
}): string {
  const issueTitle = `[Article Fix] ${params.articleTitle}`;
  const issueBody = [
    `### Article Details`,
    `- **Title:** ${params.articleTitle}`,
    `- **Slug:** \`${params.articleSlug}\``,
    `- **URL:** ${params.articleUrl}`,
    `- **Last Updated:** ${params.lastUpdated}`,
    ``,
    `### Issue / Suggested Correction`,
    `<!-- Describe the factual inaccuracy, outdated detail, broken citation, or typo below. -->`,
    ``,
    `### Supporting Source (optional)`,
    `<!-- Link to a primary or authoritative source confirming the correction. -->`,
  ].join("\n");

  const searchParams = new URLSearchParams({
    title: issueTitle,
    body: issueBody,
  });

  if (SITE_CONFIG.feedback.issueLabels) {
    searchParams.set("labels", SITE_CONFIG.feedback.issueLabels);
  }

  return `https://github.com/${SITE_CONFIG.githubRepo}/issues/new?${searchParams.toString()}`;
}

export function FeedbackButton({
  articleTitle,
  articleSlug,
  lastUpdated,
}: FeedbackButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [issueType, setIssueType] = useState("Factual error");
  const [details, setDetails] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");

  const useFormEndpoint =
    SITE_CONFIG.feedback.mode === "form-endpoint" && Boolean(SITE_CONFIG.feedback.formEndpoint);

  const canonicalArticleUrl = `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/article/${articleSlug}`;

  function handleGithubClick() {
    const liveUrl =
      typeof window !== "undefined" ? window.location.href : canonicalArticleUrl;
    const url = buildGithubIssueUrl({
      articleTitle,
      articleSlug,
      articleUrl: liveUrl,
      lastUpdated,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!details.trim() || !SITE_CONFIG.feedback.formEndpoint) return;

    setStatus("submitting");
    const liveUrl =
      typeof window !== "undefined" ? window.location.href : canonicalArticleUrl;

    try {
      const payload: Record<string, string> = {
        subject: `[${SITE_CONFIG.title}] Fix suggestion: ${articleTitle}`,
        articleTitle,
        articleSlug,
        articleUrl: liveUrl,
        lastUpdated,
        issueType,
        details: details.trim(),
        sourceUrl: sourceUrl.trim(),
      };

      if (SITE_CONFIG.feedback.web3FormsAccessKey) {
        payload.access_key = SITE_CONFIG.feedback.web3FormsAccessKey;
      }

      const response = await fetch(SITE_CONFIG.feedback.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("sent");
      setDetails("");
      setSourceUrl("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <div className="flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="font-editorial text-lg font-semibold text-[var(--ink)]">
            Spot an inaccuracy or outdated source?
          </h3>
          <p className="text-sm text-[var(--ink-secondary)]">
            {SITE_CONFIG.title} is solo-edited and read-only, so reader corrections go straight to
            the editor—no account hoops or wiki edit wars.
          </p>
        </div>

        {useFormEndpoint ? (
          <button
            id="report-error-button"
            type="button"
            onClick={() => {
              setStatus("idle");
              setModalOpen(true);
            }}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <Flag className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Report an Error / Suggest a Fix</span>
          </button>
        ) : (
          <button
            id="report-error-button"
            type="button"
            onClick={handleGithubClick}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <Flag className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Report an Error / Suggest a Fix</span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Optional Formspree / Web3Forms modal when configured */}
      {useFormEndpoint && modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-lg rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-lg)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="feedback-modal-title"
                  className="font-editorial text-xl font-semibold text-[var(--ink)]"
                >
                  Suggest a Correction
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  Article: <span className="font-medium text-[var(--ink)]">{articleTitle}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close feedback modal"
                className="rounded-lg p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {status === "sent" ? (
              <div className="mt-5 rounded-lg border border-[var(--status-verified-border)] bg-[var(--status-verified-bg)] p-4 text-sm text-[var(--status-verified-fg)]">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Thank you—your report has been sent to the editor.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="feedback-type"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Type of issue
                  </label>
                  <select
                    id="feedback-type"
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                  >
                    <option value="Factual error">Factual error</option>
                    <option value="Outdated information">Outdated information</option>
                    <option value="Broken or missing citation">Broken or missing citation</option>
                    <option value="Typo or clarity improvement">Typo or clarity improvement</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="feedback-details"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    What should be fixed?
                  </label>
                  <textarea
                    id="feedback-details"
                    required
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Quote the sentence or section and describe the accurate correction..."
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="feedback-source"
                    className="mb-1.5 block text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Supporting source URL (optional)
                  </label>
                  <input
                    id="feedback-source"
                    type="url"
                    value={sourceUrl}
                    onChange={(e) => setSourceUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs text-[var(--status-draft-fg)]">
                    Could not submit right now. You can also{" "}
                    <button
                      type="button"
                      onClick={handleGithubClick}
                      className="underline hover:text-[var(--accent)] cursor-pointer"
                    >
                      open a GitHub issue instead
                    </button>
                    .
                  </p>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-lg border border-[var(--border)] px-3.5 py-2 text-sm text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#faf9f6] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{status === "submitting" ? "Sending..." : "Submit Report"}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
