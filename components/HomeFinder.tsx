"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Glyph, GLYPH } from "./glyph";

type Option = { slug: string; name: string; town: string };

/** The bar at the foot of the hero: pick one of the four homes, see where it is, and go to it. */
export function HomeFinder({ homes, initial }: { homes: Option[]; initial: string }) {
  const router = useRouter();
  const [slug, setSlug] = useState(initial);
  const home = homes.find((h) => h.slug === slug) ?? homes[0];

  return (
    <form
      className="finder"
      action="/our-homes"
      aria-label="Find a home"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/our-homes#${home.slug}`);
      }}
    >
      <label className="finder-field">
        <span className="finder-label">
          <Glyph d={GLYPH.house} />
          Our four homes
        </span>
        <span className="finder-select">
          <select name="home" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {homes.map((h) => (
              <option key={h.slug} value={h.slug}>
                {h.name}
              </option>
            ))}
          </select>
          <Glyph d={GLYPH.chevron} size={18} />
        </span>
      </label>
      <div className="finder-field">
        <span className="finder-label">
          <Glyph d={GLYPH.pin} />
          Town
        </span>
        <span className="finder-value" aria-live="polite">
          {home.town}
        </span>
      </div>
      <div className="finder-field">
        <span className="finder-label">
          <Glyph d={GLYPH.people} />
          Each home
        </span>
        <span className="finder-value">Up to six residents</span>
      </div>
      <button className="finder-go" type="submit" aria-label={`See ${home.name}`} data-cursor="See">
        <Glyph d={GLYPH.arrow} size={20} />
        <span className="finder-go-label">See this home</span>
      </button>
    </form>
  );
}
