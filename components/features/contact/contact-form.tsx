"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, Copy, Code2, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/constants/site";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(
          payload?.error || "Failed to send message",
        );
      }

      toast.success("Message sent! I'll get back to you soon.");
      reset();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email me directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            index="01"
            eyebrow="Contact"
            title="Tell me about your project"
            description="Whether you have a detailed brief or a rough idea — I typically respond within 24 hours."
            immediate
          />

          <div className="mt-8 space-y-4">
            <FadeIn delay={0.25}>
              <div className="signal-glow rounded-xl border border-border bg-card p-5">
                <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Email
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
                  >
                    <Mail className="size-4 text-brand" />
                    {siteConfig.email}
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="h-8 border-border"
                  >
                    {copied ? (
                      <Check className="size-3.5" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                    Copy
                  </Button>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.35}>
              {siteConfig.social.github ? (
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="signal-glow flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4 text-sm text-muted-foreground transition-colors hover:border-brand/25 hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="size-4" />
                    GitHub
                  </span>
                  <ArrowUpRight className="size-3.5 opacity-50" />
                </a>
              ) : null}
            </FadeIn>

            <FadeIn delay={0.45}>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-brand" aria-hidden />
                {siteConfig.location}
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.2}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="signal-glow rounded-2xl border border-border bg-card p-6 md:p-8"
            noValidate
          >
            <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
              Project inquiry
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <Label htmlFor="name" className="text-sm">
                  Name
                </Label>
                <Input
                  id="name"
                  {...register("name")}
                  className="mt-1.5 border-border bg-surface/50"
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-destructive" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="email" className="text-sm">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="mt-1.5 border-border bg-surface/50"
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm text-destructive" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="company" className="text-sm">
                  Company{" "}
                  <span className="text-muted-foreground">(optional)</span>
                </Label>
                <Input
                  id="company"
                  {...register("company")}
                  className="mt-1.5 border-border bg-surface/50"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-sm">
                  Message
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about your project, timeline, and goals..."
                  {...register("message")}
                  className="mt-1.5 resize-none border-border bg-surface/50"
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="mt-1.5 text-sm text-destructive" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 w-full bg-brand text-brand-foreground hover:bg-brand/90"
              >
                {isSubmitting ? "Sending..." : "Send message"}
              </Button>
            </div>
          </form>
        </FadeIn>
      </div>
    </Section>
  );
}
