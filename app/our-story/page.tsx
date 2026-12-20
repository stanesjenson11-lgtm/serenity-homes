import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Leaves } from "@/components/Leaves";
import { Brackets, PageHero, Plate, Title } from "@/components/ui";
import { founders, photos, story, storyClose } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "How Serenity Homes began: founders with more than two decades in geriatric health, and a promise that every resident feels cherished and at home.",
};

export default function Story() {
  const [first, second, ...rest] = story;
  return (
    <>
      <PageHero title="Our story" lead={first}>
        <Leaves />
        <div className="story-body" data-drift>
          <Plate photo={photos.autumnLeaves} sizes="(max-width: 640px) 90vw, 55vw" className="story-plate" preload />
          <p className="story-text" data-rise>
            {second}
          </p>
        </div>
      </PageHero>

      <section className="outreach dark" aria-labelledby="heart-head">
        <canvas className="dissolve" data-carry="light" aria-hidden="true" />
        <canvas className="contours" data-tone="paper" aria-hidden="true" />
        <div className="outreach-inner story-more">
          <p className="credit" data-rise>
            The heart of our home
          </p>
          <Title id="heart-head" className="outreach-head">
            Not just clients, but family
          </Title>
          <div className="story-cols">
            <div className="outreach-copy" data-rise>
              {rest.map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
            <div className="bpanel" data-rise>
              <Brackets />
              <p className="eyebrow accent">Our founders</p>
              <p className="panel-figure">20+ years</p>
              <p className="panel-note">in geriatric health</p>
              <p className="who-founders">{founders}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand afterDark title={storyClose} text="It would be our privilege to walk this path with you." />
    </>
  );
}
