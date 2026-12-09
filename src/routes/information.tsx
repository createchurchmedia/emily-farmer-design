import { createFileRoute } from "@tanstack/react-router";

const EMAIL = "emilyfarmer808@gmail.com";

export const Route = createFileRoute("/information")({
  head: () => ({
    meta: [
      { title: "Information - Emily Farmer" },
      {
        name: "description",
        content: "About Emily Farmer, a graphic designer. Contact, services, and tools.",
      },
    ],
  }),
  component: InformationPage,
});

function InformationPage() {
  return (
    <main id="main" className="info">
      <p className="info__note">For Emily to approve</p>
      <p className="info__bio">
        Emily Farmer is a graphic designer working across branding, social media, pitch decks, and print.
        She designs for churches, businesses, realtors, and events, and she is a designer at Create Church
        Media.
      </p>
      <div className="info__columns">
        <section>
          <h2>Contact</h2>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </section>
        <section>
          <h2>Services</h2>
          <p>
            Branding
            <br />
            Social media packages
            <br />
            Pitch decks
            <br />
            Print and signage
            <br />
            Real estate marketing
          </p>
        </section>
        <section>
          <h2>Tools</h2>
          <p>
            Adobe Illustrator
            <br />
            Adobe InDesign
            <br />
            Adobe Photoshop
            <br />
            Canva
          </p>
        </section>
      </div>
    </main>
  );
}
