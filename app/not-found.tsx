import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <Section className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-brand uppercase">
        404
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex gap-4">
        <Button
          nativeButton={false}
          render={<Link href="/" />}
          className="bg-brand text-brand-foreground hover:bg-brand/90"
        >
          Go Home
        </Button>
        <Button
          nativeButton={false}
          render={<Link href="/projects" />}
          variant="outline"
        >
          View Projects
        </Button>
      </div>
    </Section>
  );
}
