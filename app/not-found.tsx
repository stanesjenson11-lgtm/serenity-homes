import { CTA, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <PageHero title="This page is not here" lead="It may have moved when our website was rebuilt. These will help you find your way.">
      <div className="lang-actions">
        <CTA href="/" label="Go to the home page" solid cursor="Home" />
        <CTA href={`tel:${site.mobile.tel}`} label={`Call ${site.mobile.display}`} cursor="Call" />
      </div>
    </PageHero>
  );
}
