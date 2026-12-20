import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Gallery } from "@/components/Gallery";
import { CTA, PageHero, Plate, Title } from "@/components/ui";
import { directions, homes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our homes",
  description:
    "The Walnut, Emily, Sara Rose and Ruggero homes: Adult Foster Care family homes in Macomb, Sterling Heights and Clinton Township, Michigan. See every room.",
};

export default function OurHomes() {
  return (
    <>
      <PageHero title="Our homes" lead="Four one-level family homes in the suburbs of Macomb County. Step inside each one.">
        <nav className="chips" aria-label="Jump to a home" data-rise>
          {homes.map((h) => (
            <a key={h.slug} className="chip" href={`#${h.slug}`}>
              {h.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {homes.map((h, i) => {
        const dark = i % 2 === 0;
        return (
          <section key={h.slug} id={h.slug} className={`home-block${dark ? " dark" : ""}`} aria-labelledby={`${h.slug}-head`}>
            <canvas className="dissolve" data-carry={dark ? "light" : "dark"} aria-hidden="true" />
            {dark && <canvas className="contours" data-tone="paper" aria-hidden="true" />}
            <div className="home-hero">
              <div className="home-hero-inner">
                <p className="eyebrow home-kicker">{h.city.split(",")[0]}, Michigan</p>
                <Title id={`${h.slug}-head`} className="home-name">
                  {h.name}
                </Title>
                <div className="lang-facts" data-rise>
                  <p>
                    <span className="eyebrow accent">Where</span>
                    {h.street}, {h.city}
                  </p>
                  {h.facts && (
                    <p>
                      <span className="eyebrow accent">Size</span>
                      {h.facts.join(", ")}
                    </p>
                  )}
                </div>
                {h.note && (
                  <p className="lead" data-rise>
                    {h.note}
                  </p>
                )}
                <div className="lang-actions">
                  <CTA href={directions(h)} label="Get directions" solid cursor="Map" />
                  <CTA href="/contact#tour" label="Schedule a tour" cursor="Tour" />
                </div>
              </div>
              <div className="lang-plate" data-drift>
                <Plate photo={h.cover} sizes="(max-width: 900px) 90vw, 45vw" preload={i === 0} />
              </div>
            </div>
            <Gallery title={h.name} photos={h.gallery} />
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
