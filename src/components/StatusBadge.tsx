import { CheckCircle2, FilePenLine, Sparkles } from "lucide-react";
import { getVerificationTone } from "@/lib/format";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const tone = getVerificationTone(status);

  return (
    <span className={`status-badge ${className}`} data-tone={tone}>
      {tone === "verified" ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : tone === "reviewed" ? (
        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <FilePenLine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}
