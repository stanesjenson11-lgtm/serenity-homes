import Image from "next/image";
import Link from "next/link";
import { ContactPanel } from "@/components/ContactPanel";
import { HomeStory } from "@/components/HomeStory";
import { TourForm } from "@/components/TourForm";
import { Arrow, Brackets, CTA, Plate, Title } from "@/components/ui";
import { about, founders, homes, life, photos, reasons, site, testimonials, whyIntro } from "@/lib/content";

const town = (city: string) => city.split(",")[0];

const lifeRows = [
  { centre: life.collage[0], copy: life.lead, side: life.collage[1], align: "right" },
  { centre: life.collage[2], copy: life.body[0], side: life.collage[5], align: "left" },
  { centre: life.collage[4], copy: life.body[1] },
  { centre: life.collage[3], copy: life.body[2] },
];

export default function Home() {
  return (
    <HomeStory>
      {/* Loading veil: the logo's mark fills from the top while the page loads. */}
      <div className="veil" role="status" aria-label={`Loading ${site.name}`}>
        <div className="veil-content">
          <div className="veil-mark">
            <span className="veil-shell" />
            <span className="veil-fill" />
          </div>
          <p className="veil-name">{site.name}</p>
        </div>
        <div className="veil-meter">
          <span />
        </div>
      </div>

      {/* THE MOTTO, carved along the foot of the first screen, under a Serenity home in its plate.
          On scroll the home grows to fill the screen and carries the words down with it ("This is home"). */}
      <section id="hero" className="hero" aria-labelledby="motto">
        <canvas className="contours" data-tone="ink" aria-hidden="true" />

        <div className="hero-inner">
          <h1 id="motto" className="display hero-title" data-words>
            <span className="motto-line">In God</span>{" "}
            <span className="motto-line">
              We Trust<span className="accent">.</span>
            </span>
          </h1>
          <figure className="hero-band">
            <div className="hero-band-clip">
              <div className="hero-band-frame">
                <Image src={photos.saraFlag.src} alt={photos.saraFlag.alt} fill sizes="100vw" placeholder="blur" preload />
              </div>
              {/* the page's contour lines run on across the photograph, in a light tone */}
              <canvas className="contours" data-tone="photo" aria-hidden="true" />
            </div>
            <figcaption className="hero-caption">
              <span>The Sara Rose Home, one of four Adult Foster Care homes in Macomb County</span>
            </figcaption>
          </figure>
          <div className="hero-copy">
            <p className="hero-tagline">{site.tagline}</p>
            <div className="hero-actions">
              <CTA href="#tour" label="Schedule a tour" solid cursor="Tour" />
              <a className="text-link" href={`tel:${site.office.tel}`} data-cursor="Call">
                Call {site.office.display}
              </a>
            </div>
          </div>
        </div>

        {/* What the home shows once it fills the screen. Only while moving: at rest the next section follows. */}
        <div className="hero-inside">
          <span className="hero-shade" aria-hidden="true" />
          <div className="inside-ui dark">
            <p className="display">
              This is <br />
              home<span className="accent">.</span>
            </p>
            <div className="inside-side">
              <p className="lead">Four one-level family homes in the suburbs of Macomb County, each with up to six residents.</p>
              <Link className="text-link" href="/our-homes" data-cursor="Homes">
                See our homes
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="who dark" aria-labelledby="who-head">
        <canvas className="contours" data-tone="paper" aria-hidden="true" />
        <div className="who-inner">
          <p className="credit" data-rise>
            Who we are
          </p>
          <Title id="who-head" className="who-head">
            Family homes, run by healthcare workers
          </Title>
          <div className="who-body">
            <div className="who-copy" data-rise>
              {about.map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
            <div className="bpanel who-panel" data-rise>
              <Brackets />
              <p className="eyebrow accent">Our founders</p>
              <p className="who-founders">{founders}</p>
              <dl className="facts">
                <div>
                  <dt>Residents</dt>
                  <dd>Up to 6 per home</dd>
                </div>
                <div>
                  <dt>Caregivers</dt>
                  <dd>1 to 2 for every 6 residents</dd>
                </div>
                <div>
                  <dt>Rooms</dt>
                  <dd>Private or semi-private, one level, ADA</dd>
                </div>
                <div>
                  <dt>Open</dt>
                  <dd>24 hours, 7 days a week</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR HOMES */}
      <section id="homes" className="services" aria-labelledby="homes-head">
        <canvas className="dissolve" data-carry="dark" aria-hidden="true" />
        <div className="services-head">
          <Title id="homes-head">Four family homes</Title>
          <p className="lead" data-rise>
            In quiet neighborhoods of Macomb County, each run by the owners themselves. Choose one to see inside.
          </p>
        </div>
        <ul className="service-cards">
          {homes.map((h) => (
            <li key={h.slug}>
              <Link href={`/our-homes#${h.slug}`} className="service-card" data-cursor="Open">
                <Plate photo={h.cover} sizes="(max-width: 640px) 40vw, (max-width: 1024px) 45vw, 24vw" className="service-plate" />
                <span className="service-greeting">{h.name.replace(/^The /, "")}</span>
                <span className="service-meta">
                  <span>{town(h.city)}</span>
                  <span className="service-when">{h.street}</span>
                </span>
                <span className="service-go">
                  See inside
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* WHY FAMILIES CHOOSE US: a horizontal run, pinned on wide screens. */}
      <section id="why" className="ministries" aria-labelledby="why-head">
        <div className="track">
          <div className="panel intro-panel">
            <Title id="why-head">Why families choose us</Title>
            <p className="lead">{whyIntro}</p>
          </div>
          {reasons.map((r) => (
            <article className="panel min-panel" key={r.title}>
              <Plate photo={r.photo} sizes="(max-width: 900px) 90vw, 62vw" />
              <div className="min-text">
                <h3 className="display">{r.title}</h3>
                <p className="min-copy">{r.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="track-progress" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* LIFE AT SERENITY: a rail of photographs. */}
      <section className="life dark" aria-labelledby="life-head">
        <canvas className="dissolve" data-carry="light" aria-hidden="true" />
        <div className="life-inner">
          <Title id="life-head" className="life-head">
            Life at Serenity
          </Title>
          <div className="rail" aria-hidden="true">
            <span className="rail-track" />
            <span className="rail-run" />
            <span className="rail-mark" />
          </div>
          {lifeRows.map((row) => (
            <div key={row.copy.slice(0, 20)}>
              <div className="row centre">
                <div className="row-plate">
                  <Plate photo={row.centre} sizes="(max-width: 640px) 86vw, 50vw" />
                </div>
                <p className="row-copy">{row.copy}</p>
              </div>
              {row.side && (
                <div className={`row side ${row.align}`}>
                  <div className="row-plate">
                    <Plate photo={row.side} sizes="(max-width: 640px) 46vw, 25vw" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* WHAT FAMILIES SAY: press a name to bring that family's words forward. */}
      <section className="voices" aria-labelledby="voices-head" data-rotator>
        <canvas className="dissolve" data-carry="dark" aria-hidden="true" />
        <canvas className="contours" data-tone="ink" aria-hidden="true" />
        <div className="voices-main">
          <Title id="voices-head" className="voices-head">
            What families say
          </Title>
          <div className="voice-stage">
            {testimonials.map((t, i) => (
              <blockquote key={t.who} className={`voice${i === 0 ? " is-on" : ""}`} data-slide={i} id={`voice-${i}`}>
                <p className="display voice-pull">{t.pull}</p>
                <p className="voice-body">{t.body}</p>
                <footer className="credit">{t.who}</footer>
              </blockquote>
            ))}
          </div>
        </div>
        <div className="bpanel voice-list" data-rise>
          <Brackets />
          <p className="eyebrow accent">In their own words</p>
          <ul>
            {testimonials.map((t, i) => (
              <li key={t.who}>
                <button data-show={i} aria-pressed={i === 0} aria-controls={`voice-${i}`}>
                  <span className="sq" />
                  {t.who}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SCHEDULE A TOUR */}
      <section id="tour" className="connect-card dark" aria-labelledby="tour-head">
        <canvas className="dissolve" data-carry="light" aria-hidden="true" />
        <div className="connect-card-inner">
          <div className="card-intro">
            <Title id="tour-head">Schedule a tour</Title>
            <p className="lead" data-rise>
              Tell us a little about who needs care. We will call you back to arrange a time.
            </p>
            <ContactPanel />
          </div>
          <TourForm />
        </div>
      </section>
    </HomeStory>
  );
}
