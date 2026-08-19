import { cn } from "@/lib/utils";

interface HighlightedTextProps {
  text: string;
  highlights: string[];
  className?: string;
  markClassName?: string;
}

export function HighlightedText({
  text,
  highlights,
  className,
  markClassName = "font-medium text-foreground",
}: HighlightedTextProps) {
  if (highlights.length === 0) {
    return <span className={className}>{text}</span>;
  }

  const pattern = new RegExp(
    `(${highlights
      .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|")})`,
    "gi",
  );
  const parts = text.split(pattern);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isMatch = highlights.some(
          (word) => word.toLowerCase() === part.toLowerCase(),
        );
        return isMatch ? (
          <span key={`${part}-${index}`} className={markClassName}>
            {part}
          </span>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        );
      })}
    </span>
  );
}
