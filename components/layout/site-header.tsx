"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { mainNav } from "@/constants/navigation";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/50 bg-background/85 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <Container as="div" className="flex h-16 items-center justify-between lg:h-[4.5rem]">
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-sm tracking-tight text-foreground"
        >
          <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-surface text-xs font-semibold transition-colors group-hover:border-brand/40">
            {siteConfig.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
          <span className="hidden font-sans text-base font-semibold sm:inline">
            {siteConfig.name.split(" ")[0]}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3.5 py-2 font-mono text-sm transition-colors",
                isActive(item.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="text-muted-foreground/50">{"//"}</span>{" "}
              {item.label.toLowerCase()}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground lg:inline-flex"
          >
            {siteConfig.email}
          </a>
          <ThemeToggle />
          <Button
            nativeButton={false}
            render={<Link href="/contact" />}
            className="hidden h-9 bg-brand px-4 text-brand-foreground hover:bg-brand/90 sm:inline-flex"
          >
            Let&apos;s talk
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs border-border bg-background">
              <SheetHeader>
                <SheetTitle className="font-mono text-sm">{siteConfig.name}</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile">
                {mainNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-3 text-base font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-surface text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button
                  nativeButton={false}
                  render={<Link href="/contact" onClick={() => setOpen(false)} />}
                  className="mt-4 bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  Let&apos;s talk
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
