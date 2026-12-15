import { createFileRoute } from "@tanstack/react-router";
import { ContactPanel } from "@/components/contact-panel";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact - Emily Farmer" },
      {
        name: "description",
        content:
          "Portfolio of Emily Farmer, a graphic designer working in branding, social media, pitch decks, print, and real estate marketing.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return <ContactPanel />;
}
