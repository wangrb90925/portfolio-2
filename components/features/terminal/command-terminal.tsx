"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Terminal, X } from "lucide-react";
import { runCommand } from "@/lib/terminal/commands";
import { siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";

type Line = {
  kind: "input" | "output" | "error" | "system";
  text: string;
};

const WELCOME: Line[] = [
  { kind: "system", text: `Welcome to ${siteConfig.name.split(" ")[0].toLowerCase()}@portfolio.` },
  { kind: "system", text: "Type `help` to list commands. Esc closes. Ctrl+` toggles." },
];

export function CommandTerminal() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((current) => !current), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "`") {
        event.preventDefault();
        toggle();
        return;
      }
      if (event.key === "Escape" && open) {
        event.preventDefault();
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, open, toggle]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight });
  }, [lines, open]);

  const submit = (raw: string) => {
    const input = raw.trim();
    if (!input) return;

    const result = runCommand(input, {
      navigate: (href) => router.push(href),
      setTheme,
    });

    setHistory((current) => [input, ...current.filter((item) => item !== input)]);
    setHistoryIndex(-1);
    setValue("");

    if (result.action === "clear") {
      setLines([]);
      return;
    }

    setLines((current) => [
      ...current,
      { kind: "input", text: input },
      ...result.lines.map((text) => ({
        kind: (result.error ? "error" : "output") as Line["kind"],
        text,
      })),
    ]);

    if (result.action === "close") {
      window.setTimeout(close, 240);
    }
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit(value);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setValue(history[nextIndex] ?? "");
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setValue("");
        return;
      }
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setValue(history[nextIndex] ?? "");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="command-terminal"
        className={cn(
          "fixed right-6 bottom-6 z-50 inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-2.5 font-mono text-xs text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-brand/40 hover:text-brand",
          open && "pointer-events-none opacity-0",
        )}
      >
        <Terminal className="size-3.5 text-brand" aria-hidden />
        <span className="hidden sm:inline">Open Terminal</span>
        <kbd className="hidden rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] text-muted-foreground md:inline">
          Ctrl+`
        </kbd>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-80 flex items-end justify-center p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="command-terminal-title"
          id="command-terminal"
        >
          <button
            type="button"
            aria-label="Close terminal"
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={close}
          />

          <div className="relative z-10 flex max-h-[min(34rem,80vh)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
              <span className="size-2.5 rounded-full bg-destructive/70" />
              <span className="size-2.5 rounded-full bg-warning/70" />
              <span className="size-2.5 rounded-full bg-success/70" />
              <h2
                id="command-terminal-title"
                className="ml-2 flex-1 font-mono text-xs text-muted-foreground"
              >
                {siteConfig.name.split(" ")[0].toLowerCase()}@portfolio — zsh
              </h2>
              <button
                type="button"
                onClick={close}
                className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                aria-label="Close terminal"
              >
                <X className="size-4" />
              </button>
            </div>

            <div
              ref={scrollerRef}
              className="relative min-h-0 flex-1 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed"
            >
              <div aria-hidden className="signal-scanlines pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative space-y-1">
                {lines.map((line, index) => (
                  <p
                    key={`${line.kind}-${index}-${line.text.slice(0, 24)}`}
                    className={cn(
                      "whitespace-pre-wrap",
                      line.kind === "input" && "text-brand",
                      line.kind === "error" && "text-destructive",
                      line.kind === "system" && "text-muted-foreground",
                      line.kind === "output" && "text-foreground",
                    )}
                  >
                    {line.kind === "input" ? `❯ ${line.text}` : line.text}
                  </p>
                ))}

                <label className="flex items-center gap-2 text-foreground">
                  <span className="text-brand">❯</span>
                  <input
                    ref={inputRef}
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    onKeyDown={onKeyDown}
                    className="min-w-0 flex-1 bg-transparent caret-brand outline-none"
                    aria-label="Terminal command"
                    autoCapitalize="off"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
