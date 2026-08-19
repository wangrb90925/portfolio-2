import Link from "next/link";
import { ArrowUpRight, Code2, Mail } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { footerNav } from "@/constants/navigation";
import { Container } from "@/components/layout/container";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="py-14 md:py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-mono text-sm font-medium text-foreground"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 font-mono text-xs tracking-[0.2em] text-brand uppercase">
              Want to connect?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline}. Building maintainable web applications with
              React, TypeScript, Node.js, and Express.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand transition-opacity hover:opacity-80"
            >
              <Mail className="size-4" />
              {siteConfig.email}
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {siteConfig.social.github ? (
              <div>
                <h3 className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
                  Connect
                </h3>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Code2 className="size-4" />
                      GitHub
                      <ArrowUpRight className="size-3 opacity-50" />
                    </a>
                  </li>
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted-foreground">
            © {year} {siteConfig.name}
          </p>
          <p className="text-xs text-muted-foreground">{siteConfig.location}</p>
        </div>
      </Container>
    </footer>
  );
}
