import { ContactForm } from "@/components/features/contact/contact-form";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description: "Get in touch to discuss your next web application project.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactForm />;
}
