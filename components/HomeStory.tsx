"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { getLenis, prefersReduced, visit } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * The home page's own scenes. Shared motion (reveals, seams, cursor, menu) lives in Shell.
 * The hero: the frame settles, the motto rises word by word, the finder comes up last; on scroll the home drifts.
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

      let intro: gsap.core.Timeline | undefined;
      if (!reduce) {
        // The intro moves the children; the scroll below moves their containers. Never the same element,
        // or the scroll records the pre-intro (hidden) state and restores it on the way back up.
        intro = gsap
          .timeline({ paused: true, defaults: { ease: "power3.out" } })
          .from(".masthead", { autoAlpha: 0, y: -16, duration: 0.8 }, 0)
          .fromTo(".hero-photo img", { scale: 1.14 }, { scale: 1, duration: 2.4, ease: "power2.out" }, 0)
          .from(".hero-wash, #hero .contours", { autoAlpha: 0, duration: 1.4 }, 0.1)
          // the letters rise in one by one
          .from(".hero-title .ch", { autoAlpha: 0, yPercent: 60, stagger: 0.035, duration: 0.8 }, 0.3)
          .from(".hero-copy > :not(.hero-title)", { autoAlpha: 0, y: 18, stagger: 0.1, duration: 1 }, 0.7)
          .from(".finder", { autoAlpha: 0, y: 30, duration: 1.1 }, 1);

        // On scroll the home drifts down inside its frame and the words lift away. Containers only: the intro owns their children.
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } })
          .to(".hero-photo", { yPercent: 14 }, 0)
          .to(".hero-copy", { y: -70, autoAlpha: 0 }, 0);

        /* ---------- why families choose us: a pinned horizontal run, on wide screens and on phones tall enough to hold a panel ---------- */
        const mm = gsap.matchMedia();
        mm.add("(min-width: 900px), (min-height: 620px)", () => {
          const section = one("#why");
          const track = one(".track");
          const run = () => track.scrollWidth - innerWidth;
          section.classList.add("is-run");
          const horizontal = gsap
            .timeline({
              defaults: { ease: "none" },
              // anticipatePin: phones scroll on their own thread, so the pin is applied a beat early instead of a frame late
              scrollTrigger: { trigger: section, pin: true, anticipatePin: 1, start: "top top", end: () => `+=${run()}`, scrub: 1, invalidateOnRefresh: true },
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
        // short phones and phones on their side keep the panels stacked: each photo drifts and each title spells itself in
        mm.add("(max-width: 899px) and (max-height: 619px)", () => {
          q(".min-panel").forEach((panel) => {
            gsap.fromTo(panel.querySelector("img"), { yPercent: -8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true } });
            gsap.from(SplitText.create(panel.querySelector("h3")!, { type: "words,chars", aria: "auto" }).chars, {
              yPercent: 110,
              opacity: 0,
              stagger: 0.02,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: panel.querySelector("h3"), start: "top 85%", toggleActions: "play none none reverse" },
            });
          });
        });
        off.push(() => mm.revert());
      }

      /* ---------- the loading veil: the mark fills, then lifts. Hidden, never removed: React owns the node. ---------- */
      const veil = one(".veil");
      // Lifting drops main back under the masthead, so the masthead can fade in over the fading veil.
      const lift = () => veil.setAttribute("data-lifting", "");
      const hideVeil = () => (lift(), (veil.style.display = "none"));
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
        const ready = Promise.race([
          Promise.all([document.fonts.ready, new Promise((r) => setTimeout(r, reduce ? 200 : 1000))]),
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
                lift();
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
