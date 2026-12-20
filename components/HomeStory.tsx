"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { getLenis, isPhone, prefersReduced, visit } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Pinned scroll length of the hero, in viewport heights. Shorter on phones.
const heroVh = () => (isPhone() ? 3 : 4);

/**
 * The home page's own scenes. Shared motion (reveals, seams, cursor, menu) lives in Shell.
 * The hero: the motto, and the logo's gold ring with a home inside it. On scroll the ring opens like a window
 * until the home fills the screen ("This is home").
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
      const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
      const off: (() => void)[] = [];
      let alive = true;
      const lenis = getLenis();
      if (first) lenis?.stop();

      const hero = one("#hero");
      const tilt = one(".seal-tilt");
      const seal = one(".seal");
      const disc = one(".seal-disc");
      const win = one(".hero-window");

      /* ---------- geometry: where the ring's window sits, in the hero's own coordinates (transforms ignored) ---------- */
      let geo: { x: number; y: number; r0: number; r1: number } | null = null;
      const measure = () => {
        let x = 0;
        let y = 0;
        for (let el: HTMLElement | null = disc; el && el !== hero; el = el.offsetParent as HTMLElement | null) {
          x += el.offsetLeft;
          y += el.offsetTop;
        }
        const r0 = disc.offsetWidth / 2;
        const cx = x + r0;
        const cy = y + r0;
        const w = win.offsetWidth;
        const h = win.offsetHeight;
        geo = { x: cx, y: cy, r0, r1: Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) + 2 };
        // The disc shows the very same crop of the photo as the full-screen window, so the hand-over is seamless.
        disc.style.setProperty("--dx", `${-x}px`);
        disc.style.setProperty("--dy", `${-y}px`);
        disc.style.setProperty("--dw", `${w}px`);
        disc.style.setProperty("--dh", `${h}px`);
      };
      const open = { t: 0 };
      const paint = () => {
        if (!geo) measure();
        const g = geo!;
        win.style.clipPath = `circle(${g.r0 + (g.r1 - g.r0) * open.t}px at ${g.x}px ${g.y}px)`;
      };
      const onRefresh = () => {
        geo = null;
        if (!reduce) paint();
      };
      ScrollTrigger.addEventListener("refresh", onRefresh);
      off.push(() => ScrollTrigger.removeEventListener("refresh", onRefresh));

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
        paint();
        intro = gsap
          .timeline({ paused: true, defaults: { ease: "power3.out" } })
          .from(".masthead", { autoAlpha: 0, y: -16, duration: 0.8 }, 0)
          .from(tilt, { y: 160, autoAlpha: 0, duration: 2, ease: "power2.out" }, 0)
          .fromTo(".seal .halo-trace", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }, 0.2)
          .from(".seal-disc", { scale: 0.86, autoAlpha: 0, duration: 1.6 }, 0.7)
          .from("#hero .contours", { autoAlpha: 0, duration: 1.6 }, 0.2)
          // The intro moves the children; the scroll below moves their containers. Never the same element,
          // or the scroll records the pre-intro (hidden) state and restores it on the way back up.
          .from(".identity .eyebrow", { autoAlpha: 0, duration: 0.6 }, 0.18)
          .add(words(one(".hero-title")).play(), 0.18)
          .from(".identity .hero-tagline, .identity .hero-lead", { autoAlpha: 0, y: 16, stagger: 0.12, duration: 1 }, 0.8)
          .from(".panels > *", { autoAlpha: 0, y: 20, stagger: 0.12, duration: 1 }, 0.9)
          .from(".hero-foot > *", { autoAlpha: 0, y: 20, stagger: 0.08, duration: 1 }, 1.4);

        // The ring leans toward the cursor while the hero is at rest.
        let tiltOn = true;
        const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.9, ease: "power3.out" });
        const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.9, ease: "power3.out" });
        const lean = (e: PointerEvent) => {
          if (!tiltOn) return;
          rx((0.5 - e.clientY / innerHeight) * 12);
          ry((e.clientX / innerWidth - 0.5) * 16);
        };
        if (finePointer) {
          window.addEventListener("pointermove", lean);
          off.push(() => window.removeEventListener("pointermove", lean));
        }

        // One pinned stage: the words leave, a caption passes, then the ring opens onto the home.
        const H = 0.34;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: hero,
              pin: true,
              start: "top top",
              end: () => `+=${innerHeight * heroVh()}`,
              scrub: 1,
              onUpdate: (s) => {
                const rest = s.progress < 0.02;
                if (rest !== tiltOn) {
                  tiltOn = rest;
                  if (!rest) {
                    rx(0);
                    ry(0);
                  }
                }
              },
            },
          })
          .to(".identity", { y: -60, autoAlpha: 0, duration: 0.07 }, 0)
          .to(".panels", { x: 80, autoAlpha: 0, duration: 0.07 }, 0)
          .to(".hero-foot", { y: 40, autoAlpha: 0, duration: 0.05 }, 0)
          .fromTo(".cap-title", { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.08 }, 0.07)
          .fromTo(".cap-body", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.08 }, 0.11)
          .to(".hero-caption > *", { y: -30, autoAlpha: 0, duration: 0.06, stagger: 0.01 }, 0.27)
          // The hand-over: the full-screen window replaces the disc at exactly the same size and crop.
          .set(disc, { autoAlpha: 0 }, H)
          .set(win, { autoAlpha: 1 }, H)
          .to(open, { t: 1, duration: 0.3, ease: "power2.in", onUpdate: paint }, H)
          .to(seal, { scale: 4.5, duration: 0.3, ease: "power2.in" }, H)
          .to(".scene", { autoAlpha: 0, duration: 0.08 }, H + 0.2)
          .to("#hero .contours", { autoAlpha: 0, duration: 0.15 }, H)
          .fromTo(".hero-window img", { scale: 1.18 }, { scale: 1, duration: 0.36, ease: "power2.out" }, H)
          .fromTo(".hero-shade", { opacity: 0 }, { opacity: 1, duration: 0.1 }, H + 0.28)
          .fromTo(".inside-ui > *", { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.04, duration: 0.1 }, H + 0.34)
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
        const img = one<HTMLImageElement>(".seal-disc img");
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
