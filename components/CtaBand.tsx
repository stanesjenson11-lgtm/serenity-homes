import { site } from "@/lib/site";
import { CTA, Title } from "./ui";

/** The dark closing band on inner pages: one line, and the two ways to reach us. */
export function CtaBand({
  title = "Come and see the homes for yourself.",
  text = "Call any hour, or send a tour request and we will call you back to arrange a time.",
  afterDark,
}: {
  title?: string;
  text?: string;
  /** The section before is dark too: no seam, the two read as one. */
  afterDark?: boolean;
}) {
  return (
    <section className="announce dark" aria-labelledby="band-head">
      {!afterDark && <canvas className="dissolve" data-carry="light" aria-hidden="true" />}
      <canvas className="contours" data-tone="paper" aria-hidden="true" />
      <div className="announce-inner">
        <Title id="band-head">{title}</Title>
        <p className="lead" data-rise>
          {text}
        </p>
        <div className="announce-actions">
          <CTA href="/contact#tour" label="Schedule a tour" solid cursor="Tour" />
          <CTA href={`tel:${site.mobile.tel}`} label={`Call ${site.mobile.display}`} cursor="Call" />
        </div>
      </div>
    </section>
  );
}
