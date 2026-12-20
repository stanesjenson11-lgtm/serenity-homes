import Link from "next/link";
import { nav, site } from "@/lib/site";
import { CTA, Swap } from "./ui";

/** Revealed from under the page on every route, framed in the halo's yellow. */
export function Footer() {
  return (
    <footer id="contact-footer" className="footer">
      <div className="footer-fixed">
        <div className="footer-panel dark">
          <canvas className="contours" data-tone="paper" aria-hidden="true" />
          <div className="footer-head">
            <h2 className="display" data-words>
              {site.motto}
              <span className="accent">.</span>
            </h2>
            <p className="footer-tagline">{site.tagline}</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {[{ href: "/", label: "Home" }, ...nav].map(({ href, label }) => (
              <Link key={href} href={href} data-letters>
                {label}
              </Link>
            ))}
          </nav>
          <div className="footer-info">
            <p>
              {site.mobile.label} <a href={`tel:${site.mobile.tel}`}>{site.mobile.display}</a>
            </p>
            <p>
              {site.office.label} <a href={`tel:${site.office.tel}`}>{site.office.display}</a>
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>Open 24 hours, 7 days a week</p>
          </div>
          <div className="footer-row">
            <p className="legal">
              © {new Date().getFullYear()} {site.legalName}. Caring for seniors in Macomb County since {site.founded}.
            </p>
            <CTA href="/contact#tour" label="Schedule a tour" cursor="Tour" />
            <div className="socials">
              <a href={`tel:${site.mobile.tel}`}>
                <Swap text="Call" />
              </a>
              <a href={`mailto:${site.email}`}>
                <Swap text="Email" />
              </a>
              <Link href="/contact#visit">
                <Swap text="Visit" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
