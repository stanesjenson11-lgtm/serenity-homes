import type { Metadata } from "next";
import { CTA, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

/** Where the tour form lands when it was sent without JavaScript. */
export default function ThankYou() {
  return (
    <PageHero
      title="Thank you"
      lead={`We have your tour request and will call you soon to arrange a time. Need us sooner? Call ${site.mobile.display}, any hour.`}
    >
      <div className="lang-actions">
        <CTA href="/" label="Back to the home page" solid cursor="Home" />
        <CTA href={`tel:${site.mobile.tel}`} label={`Call ${site.mobile.display}`} cursor="Call" />
      </div>
    </PageHero>
  );
}
