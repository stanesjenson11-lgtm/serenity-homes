import type { Metadata } from "next";
import { ContactPanel } from "@/components/ContactPanel";
import { TourForm } from "@/components/TourForm";
import { Arrow, PageHero, Plate, Title } from "@/components/ui";
import { contactIntro, directions, homes, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact us and schedule a tour",
  description: `Call ${site.mobile.display} any hour, email ${site.email}, or request a tour of a Serenity Homes family home in Macomb County, Michigan.`,
};

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" lead={contactIntro}>
        <ContactPanel />
      </PageHero>

      <section id="tour" className="connect-card dark" aria-labelledby="tour-head">
        <canvas className="dissolve" data-carry="light" aria-hidden="true" />
        <div className="connect-card-inner">
          <div className="card-intro">
            <Title id="tour-head">Schedule a tour</Title>
            <p className="lead" data-rise>
              Tell us a little about who needs care. We will call you back to arrange a time to visit.
            </p>
          </div>
          <TourForm />
        </div>
      </section>

      <section id="visit" className="services" aria-labelledby="visit-head">
        <canvas className="dissolve" data-carry="dark" aria-hidden="true" />
        <div className="services-head">
          <Title id="visit-head">Visit our homes</Title>
          <p className="lead" data-rise>
            All four homes are in the suburbs of Macomb County.
          </p>
        </div>
        <ul className="service-cards">
          {homes.map((h) => (
            <li key={h.slug} className="service-card">
              <Plate photo={h.cover} sizes="(max-width: 640px) 40vw, (max-width: 1024px) 45vw, 24vw" className="service-plate" />
              <h3 className="service-greeting">{h.name.replace(/^The /, "")}</h3>
              <address className="service-meta">
                <span>{h.street}</span>
                <span className="service-when">{h.city}</span>
              </address>
              <a className="service-go" href={directions(h)} target="_blank" rel="noopener noreferrer" data-cursor="Map">
                Get directions
                <Arrow />
                <span className="sr-only"> to {h.name} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
