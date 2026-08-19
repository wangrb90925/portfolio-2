import { cn } from "@/lib/utils";

export function GradientRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-px w-full bg-gradient-to-r from-transparent via-brand/35 to-transparent",
        className,
      )}
    />
  );
}
