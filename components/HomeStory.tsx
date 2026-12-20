"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { getLenis, isPhone, prefersReduced, visit } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Pinned scroll length of the hero, in viewport heights. Shorter on phones.
const heroVh = () => (isPhone() ? 2 : 2.5);

/**
 * The home page's own scenes. Shared motion (reveals, seams, cursor, menu) lives in Shell.
 * The hero: the motto carved along the foot of the screen, a Serenity home in its plate above it. On scroll the plate
 * grows until the home fills the screen ("This is home"), carrying the words down and out as its edge passes.
 */
export function HomeStory({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const first = visit.firstLoad;
      if (first && !location.hash) {
        history.scrollRestoration = "manual";
        scrollTo(0, 0);
      }
      const q = gsap.utils.selector(root);
      const one = <T extends HTMLElement = HTMLElement>(s: string) => q(s)[0] as T;
      const reduce = prefersReduced();
      const off: (() => void)[] = [];
      let alive = true;
      const lenis = getLenis();
      if (first) lenis?.stop();

      const hero = one("#hero");
      const inner = one(".hero-inner");
      const clip = one(".hero-band-clip");

      /* ---------- geometry: how far the plate sits from each edge of the screen. CSS turns --o (0 to 1) into the
         plate's clip, the photo's frame and the words' ride; see .hero-inner. Nothing here is transformed. ---------- */
      const measure = () => {
        const i = inner.getBoundingClientRect();
        const c = clip.getBoundingClientRect();
        inner.style.setProperty("--ox", `${c.left - i.left}px`);
        inner.style.setProperty("--oy", `${c.top - i.top}px`);
        inner.style.setProperty("--ow", `${i.right - c.right}px`);
        inner.style.setProperty("--oh", `${i.bottom - c.bottom}px`);
      };

      const words = (el: Element) =>
        gsap.from(SplitText.create(el, { type: "words", aria: "auto" }).words, {
          opacity: 0,
          y: "0.35em",
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
          paused: true,
        });

      let intro: gsap.core.Timeline | undefined;
      if (!reduce) {
        measure();
        ScrollTrigger.addEventListener("refreshInit", measure);
        off.push(() => ScrollTrigger.removeEventListener("refreshInit", measure));

        // The intro moves the children; the scroll below moves their containers. Never the same element,
        // or the scroll records the pre-intro (hidden) state and restores it on the way back up.
        intro = gsap
          .timeline({ paused: true, defaults: { ease: "power3.out" } })
          .from(".masthead", { autoAlpha: 0, y: -16, duration: 0.8 }, 0)
          .from(".hero-band-frame", { autoAlpha: 0, scale: 1.06, duration: 1.8, ease: "power2.out" }, 0)
          .from("#hero .contours", { autoAlpha: 0, duration: 1.6 }, 0.2)
          .add(words(one(".hero-title")).play(), 0.3)
          .from(".hero-copy > *", { autoAlpha: 0, y: 16, stagger: 0.12, duration: 1 }, 0.9)
          .from(".hero-caption span", { autoAlpha: 0, duration: 0.8 }, 1.2);

        // One pinned stage: the plate opens onto the home, then the home speaks.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: hero, pin: true, start: "top top", end: () => `+=${innerHeight * heroVh()}`, scrub: 1 },
          })
          .to(".hero-caption", { autoAlpha: 0, duration: 0.04 }, 0)
          .fromTo(inner, { "--o": 0 }, { "--o": 1, duration: 0.5, ease: "power2.inOut" }, 0)
          .fromTo(".hero-band-frame img", { scale: 1.12 }, { scale: 1, duration: 0.55, ease: "power2.out" }, 0)
          // Not at 0: a tween there records the intro's hidden start and restores it on every refresh.
          // The page's own lines need no fade; the opening photograph covers them.
          .to(".hero-band-clip .contours", { autoAlpha: 0, duration: 0.15 }, 0.3)
          .set(".hero-inside", { autoAlpha: 1 }, 0.45)
          .fromTo(".hero-shade", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.45)
          .fromTo(".inside-ui > *", { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.14 }, 0.55)
          .to({}, { duration: 0 }, 1);

        /* ---------- why families choose us: a pinned horizontal run, on screens wide enough for it ---------- */
        const mm = gsap.matchMedia();
        mm.add("(min-width: 900px)", () => {
          const section = one("#why");
          const track = one(".track");
          const run = () => track.scrollWidth - innerWidth;
          section.classList.add("is-run");
          const horizontal = gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: section, pin: true, start: "top top", end: () => `+=${run()}`, scrub: 1, invalidateOnRefresh: true },
            })
            .to(track, { x: () => -run() }, 0)
            .fromTo(".track-progress span", { scaleX: 0 }, { scaleX: 1 }, 0);
          q(".min-panel").forEach((panel) => {
            const along = { trigger: panel, containerAnimation: horizontal, start: "left right", end: "right left", scrub: true };
            gsap.fromTo(panel.querySelector("img"), { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: "none", scrollTrigger: along });
            // words then chars: lines may only break between words
            gsap.from(SplitText.create(panel.querySelector("h3")!, { type: "words,chars", aria: "auto" }).chars, {
              yPercent: 110,
              opacity: 0,
              stagger: 0.02,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: panel, containerAnimation: horizontal, start: "left 70%", toggleActions: "play none none reverse" },
            });
          });
          return () => section.classList.remove("is-run");
        });
        off.push(() => mm.revert());
      }

      /* ---------- the loading veil: the mark fills, then lifts. Hidden, never removed: React owns the node. ---------- */
      const veil = one(".veil");
      const hideVeil = () => (veil.style.display = "none");
      if (!first) {
        hideVeil();
        intro?.progress(1);
      } else {
        const progress = { v: 0 };
        const fill = () =>
          gsap.set(".veil-fill, .veil-meter span", {
            scaleY: (i) => (i === 0 ? progress.v : 1),
            scaleX: (i) => (i === 1 ? progress.v : 1),
          });
        const creep = gsap.to(progress, { v: 0.7, duration: 3, ease: "power1.out", onUpdate: fill });
        const img = one<HTMLImageElement>(".hero-band img");
        const loaded = new Promise((r) => (img.complete ? r(0) : img.addEventListener("load", r, { once: true })));
        const ready = Promise.race([
          Promise.all([document.fonts.ready, new Promise((r) => setTimeout(r, reduce ? 200 : 1000)), loaded]),
          new Promise((r) => setTimeout(r, 5000)),
        ]);
        ready.then(
          contextSafe!(() => {
            if (!alive) return;
            creep.kill();
            gsap
              .timeline()
              .to(progress, { v: 1, duration: 0.5, ease: "power3.out", onUpdate: fill })
              .to(".veil-content, .veil-meter", { autoAlpha: 0, y: -12, duration: 0.43, ease: "power2.out" })
              .to(veil, { autoAlpha: 0, duration: reduce ? 0.2 : 0.8, ease: "power2.out" }, "+=0.2")
              .add(() => {
                veil.setAttribute("aria-label", "Loaded");
                intro?.play();
              }, "<")
              .add(() => {
                hideVeil();
                lenis?.start();
                ScrollTrigger.refresh();
              });
          }),
        );
      }

      return () => {
        alive = false;
        off.forEach((f) => f());
        lenis?.start();
      };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
