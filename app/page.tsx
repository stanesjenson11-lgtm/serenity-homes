import Image from "next/image";
import Link from "next/link";
import { ContactPanel } from "@/components/ContactPanel";
import { Halo } from "@/components/Halo";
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

      {/* THE MOTTO: the hero, then the ring opens like a window onto a Serenity home. */}
      <section id="hero" className="hero" aria-labelledby="motto">
        <canvas className="contours" data-tone="ink" aria-hidden="true" />

        <div className="hero-window">
          <Image src={photos.saraFlag.src} alt={photos.saraFlag.alt} fill sizes="100vw" placeholder="blur" preload />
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

        <div className="hero-caption" aria-hidden="true">
          <p className="display cap-title">
            Care for those <br />
            who once <br />
            cared for us<span className="accent">.</span>
          </p>
          <p className="cap-body">{founders}</p>
        </div>

        <div className="scene" aria-hidden="true">
          <div className="seal-tilt">
            <div className="seal">
              <div className="seal-disc">
                <div className="seal-disc-img">
                  <Image src={photos.saraFlag.src} alt="" fill sizes="100vw" placeholder="blur" preload />
                </div>
              </div>
              <Halo id="halo-hero" className="seal-ring" />
            </div>
          </div>
        </div>

        <div className="hero-ui">
          <div className="hero-mid">
            <div className="identity">
              <p className="eyebrow muted">{site.name} · Macomb County, Michigan</p>
              <h1 id="motto" className="display hero-title" data-words>
                {site.motto}
              </h1>
              <p className="hero-tagline">{site.tagline}</p>
              <p className="hero-lead">Adult Foster Care family homes, caring for seniors since {site.founded}.</p>
            </div>
            <div className="panels">
              <a className="bpanel panel-link" href={`tel:${site.mobile.tel}`} data-cursor="Call">
                <Brackets />
                <p className="eyebrow accent">Any hour</p>
                <dl>
                  <dt>
                    {site.mobile.label} {site.mobile.display}
                  </dt>
                  <dd>
                    {site.office.label} {site.office.display}
                  </dd>
                  <dd>24 hours, 7 days a week</dd>
                </dl>
              </a>
              <div className="bpanel">
                <Brackets />
                <p className="eyebrow accent">Our homes</p>
                <p className="panel-figure">Four homes</p>
                <p className="panel-note">Up to six residents each</p>
              </div>
            </div>
          </div>
          <div className="hero-foot">
            <p className="foot-link">Adult Foster Care · Since {site.founded}</p>
            <CTA href="#tour" label="Schedule a tour" solid cursor="Tour" />
            <p className="foot-link right">Scroll to come in</p>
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
