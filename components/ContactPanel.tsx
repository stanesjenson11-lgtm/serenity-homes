import { site } from "@/lib/site";
import { Brackets } from "./ui";

/** Phone numbers, email and hours, in a bracket panel. */
export function ContactPanel() {
  return (
    <div className="bpanel contact-panel" data-rise>
      <Brackets />
      <p className="eyebrow accent">Talk to us</p>
      <dl>
        <div>
          <dt>{site.mobile.label}, any hour</dt>
          <dd>
            <a href={`tel:${site.mobile.tel}`}>{site.mobile.display}</a>
          </dd>
        </div>
        <div>
          <dt>{site.office.label}</dt>
          <dd>
            <a href={`tel:${site.office.tel}`}>{site.office.display}</a>
          </dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </dd>
        </div>
        <div>
          <dt>Hours</dt>
          <dd>{site.hours}</dd>
        </div>
      </dl>
    </div>
  );
}
