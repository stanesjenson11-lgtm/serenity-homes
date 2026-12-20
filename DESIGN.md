---
name: Serenity Homes
description: Adult Foster Care family homes in Macomb County, Michigan. In God We Trust. Built in the Compassion Worship Center system, in the logo's navy and halo yellow.
colors:
  white: "oklch(0.975 0.004 252)"
  ink: "oklch(0.24 0.065 252)"
  blue: "oklch(0.5 0.135 248)"
  halo: "oklch(0.925 0.085 92)"
  sun: "oklch(0.82 0.165 82)"
  grey-light: "oklch(0.47 0.03 252)"
  grey-dark: "oklch(0.8 0.03 252)"
  line-light: "oklch(0.87 0.012 252)"
  line-dark: "oklch(0.42 0.05 252)"
typography:
  impact:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 6.7vw, 7.5rem)"
    fontWeight: 800
    fontStretch: "62%"
    lineHeight: 0.9
    letterSpacing: "-0.005em"
    textTransform: uppercase
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 6rem)"
    fontWeight: 800
    fontStretch: "62%"
    lineHeight: 0.9
    textTransform: uppercase
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.25vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.04em"
    textTransform: uppercase
  script:
    fontFamily: "Satisfy, cursive"
    fontSize: "clamp(1.45rem, 2.1vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  none: "0"
  pill: "22px"
  circle: "50%"
spacing:
  gutter: "clamp(1rem, 2.2vw, 2rem)"
  section: "clamp(7rem, 12vw, 10rem)"
components:
  cta:
    textColor: "{colors.ink}"
    height: "3.25rem"
    minWidth: "14rem"
    shape: "chamfered rectangle, bottom-right corner cut; 1px ring; halo flood wipes in from the left on hover"
  cta-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  cta-solid-on-dark:
    backgroundColor: "{colors.halo}"
    textColor: "{colors.ink}"
  chip:
    rounded: "{rounded.pill}"
    height: "44px"
  field:
    backgroundColor: transparent
    border: "1px bottom only, {colors.line-dark} on night"
    height: "48px"
---

# Serenity Homes design system

The site follows the Compassion Worship Center project's UI exactly, at the owner's request. It keeps the same layout, components and motion, recoloured from that site's black, white and red into the Serenity logo's navy, white and halo yellow.

## Colour

- **White** is the light surface. **Ink**, a night navy, is both the text on white and the dark surface (`.dark`).
- The accent depends on the surface. On white it is **blue**, the logo's own blue. On night it is **halo**, a pastel of the logo's gold. Use the `--accent` token, which `.dark` switches for you, plus `--muted` and `--line`.
- Every button flood is halo, with ink words, on both surfaces.
- **Sun**, the logo's saturated gold, draws only the ring (and the falling leaves on the story page).
- A heading ends in a full stop in the accent colour (`Title` / `PageHero` in `components/ui.tsx` add it).

## Type

- One family: Archivo with its width axis. Display text is 62% wide, 800 weight, uppercase, with a 0.9 line height. Body and labels use the normal width.
- Satisfy, the logo's tagline face, sets only the tagline "a peaceful home for your latter years", in the hero and the footer.
- "IN GOD WE TRUST" is the hero's h1, at the impact size. It closes every page again as the footer's headline.
- Body text is 17px and leads about 20px, a step larger than the reference because many readers are older. Labels are 12px uppercase at 600 weight.

## Shapes

- **Plate**: photographs sit in a stepped-corner clip (`#plate`, defined once in the layout) with a 30% hairline. On hover the photo insets 4%.
- **Brackets**: four corner strokes frame information panels (`.bpanel`).
- **CTA**: a chamfered rectangle (`CtaFrame`).
- Corners are square everywhere else. The only round shapes are the ring's window, the cursor, and pill chips and choices (22px).

## Motion

The motion comes from the reference and uses GSAP, ScrollTrigger, SplitText and Lenis. Everything has a reduced-motion version (`html.still`).

- **Veil**: on the first visit only, the logo's mark fills from the top while the page loads, then lifts away.
- **Hero**: the stage is pinned for four screens (three on phones).
  1. The motto, panels and button leave.
  2. The caption "Care for those who once cared for us" passes.
  3. The ring's window grows into a full-screen photograph of a home while the ring flies outward.
  4. "This is home." arrives.
- **Seams**: a section carries the previous section's colour as pixel tiles that burn off as it scrolls in (`canvas.dissolve`, `data-carry`).
- **Contours**: slow marching-squares lines over light and dark sections. They animate only while on screen.
- **Track**: "Why families choose us" runs sideways, pinned, at 900px and wider. Below that width it stacks.
- **Rail**: a dashed thread with a turning square runs down "Life at Serenity". Photographs and words move at different depths.
- **Testimonials**: one voice at a time, like the reference's leaders list. They rotate every 7 seconds while on screen and hold while someone is choosing.
- **Footer**: revealed from under the page inside a halo frame. On short phones it scrolls normally instead.
- **Small motion**: a custom cursor with labels, magnetic buttons, letter-swap links, and word and letter reveals.

## Layout

- The gutter is `--g`. The masthead is fixed and uses `mix-blend-mode: difference`, so it inverts over whatever it sits on.
- Breakpoints:
  - 1300px: the masthead drops the phone number.
  - 1100px: the menu moves into a full-screen sheet.
  - 1024px: the hero stacks and the ring moves lower.
  - 640px: phone layout.
- Section order on the home page:
  1. Hero (white)
  2. Who we are (night)
  3. Four homes (white)
  4. Why families choose us (white)
  5. Life at Serenity (night)
  6. What families say (white)
  7. Schedule a tour (night)
  8. Footer
