import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Brackets, CTA, PageHero, Plate, Title } from "@/components/ui";
import { careTypes, consultant, life, mission, photos, reasons, serviceGroups, vision } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services and costs",
  description:
    "24-hour personal care, medication management, memory care, respite care, therapy, homemade meals and more. Residential care and memory care from $5,000 to $8,000 a month on average.",
};

const strip = [photos.careCompanions, reasons[2].photo, life.collage[0], photos.careHands, life.collage[2], life.collage[4]];

export default function Services() {
  return (
    <>
      <PageHero title={vision.line} lead={vision.body}>
        <div className="story-body" data-drift>
          <Plate photo={photos.careCompanions} sizes="(max-width: 640px) 90vw, 55vw" className="story-plate" preload />
          <div className="story-text" data-rise>
            <p className="eyebrow accent">Our mission</p>
            {mission.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
        </div>
      </PageHero>

      <section className="rhythm" aria-labelledby="services-head">
        <div className="rhythm-head">
          <Title id="services-head">What we provide</Title>
          <p className="lead" data-rise>
            Everything a resident needs, in one family home, 24 hours a day.
          </p>
        </div>
        <ol className="rhythm-list">
          {serviceGroups.map((g) => (
            <li key={g.title} className="rhythm-row" data-rise>
              <h3 className="rhythm-what">{g.title}</h3>
              <ul className="rhythm-items">
                {g.items.map((it) => (
                  <li key={it}>
                    <span className="sq" />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="give-ways care-types" aria-labelledby="costs-head">
        <Title id="costs-head">Care options and costs</Title>
        <p className="lead give-lead" data-rise>
          Two kinds of care, with prices stated plainly.
        </p>
        <div className="give-grid">
          {careTypes.map((c) => (
            <div key={c.title} className="bpanel" data-rise>
              <Brackets />
              <p className="eyebrow accent">{c.priceNote}</p>
              <h3 className="give-title">{c.title}</h3>
              <p className="panel-figure care-price">{c.price}</p>
              <ul className="care-items">
                {c.items.map((it) => (
                  <li key={it}>
                    <span className="sq" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="give-copy">{c.footnote}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="outreach dark" aria-labelledby="consult-head">
        <canvas className="dissolve" data-carry="light" aria-hidden="true" />
        <canvas className="contours" data-tone="paper" aria-hidden="true" />
        <div className="outreach-inner">
          <p className="credit" data-rise>
            Beyond our homes
          </p>
          <Title id="consult-head" className="outreach-head">
            Help finding the right place
          </Title>
          <p className="outreach-copy" data-rise>
            {consultant}
          </p>
          <CTA href="/contact#tour" label="Talk to us" cursor="Talk" />
        </div>
      </section>

      <section className="strip" aria-label="Moments from our homes">
        <canvas className="dissolve" data-carry="dark" aria-hidden="true" />
        <ul className="strip-grid" data-drift>
          {strip.map((p) => (
            <li key={p.src.src}>
              <Plate photo={p} sizes="(max-width: 640px) 50vw, 33vw" />
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
