import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REVEAL = ".about-profile-card,.about-tech-card,.skill-card,.education-card,.achievement-card," +
  ".project-card-image-wrap,.project-card-info,section:not(.hero) p,section:not(.hero) form,.portfolio-footer>*";

export default function useScrollFx() {
  useEffect(() => {
    // active section highlight in the navbar
    const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      const hit = links.find((a) => a.hash === `#${e.target.id}`);
      if (e.isIntersecting && hit) links.forEach((a) => a.classList.toggle("is-current", a === hit));
    }), { rootMargin: "-45% 0px -54% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

    const nav = document.querySelector(".navbar");
    const onScroll = () => nav?.classList.toggle("is-scrolled", scrollY > 40);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // fade + slide up, staggered; skips elements nested inside another target
      const items = gsap.utils.toArray(REVEAL).filter((el) => !el.parentElement.closest(REVEAL));
      gsap.set(items, { opacity: 0, y: 36, transition: "none" });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1,
          overwrite: true, clearProps: "opacity,transform,transition",
        }),
      });

      // heading text reveal (clip wipe keeps the gradient text intact)
      gsap.utils.toArray("section:not(.hero) h2").forEach((h) => gsap.fromTo(h,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(-20% -10% -20% -10%)", duration: 1, ease: "power3.out",
          clearProps: "clipPath", scrollTrigger: { trigger: h, start: "top 88%", once: true } }));

      // parallax and zoom use `translate` / `scale`, so existing CSS transforms stay untouched
      const scrub = (selector, apply, hero) => gsap.utils.toArray(selector).forEach((el) =>
        ScrollTrigger.create({
          trigger: el.closest("section") || el,
          start: hero ? "top top" : "top bottom",
          end: "bottom top",
          onUpdate: (self) => apply(el.style, self.progress),
        }));
      scrub(".hero-character", (s, p) => { s.translate = `0 ${p * 50}px`; s.scale = 1 + p * 0.05; }, true);
      scrub(".hero-name", (s, p) => { s.translate = `0 ${p * 110}px`; }, true);
      scrub(".education-bg-text,.contact-bg-text,.achievements-bg-text",
        (s, p) => { s.translate = `0 ${(0.5 - p) * 120}px`; });
      scrub(".about-profile-card img,.achievement-card img", (s, p) => { s.scale = 1 + p * 0.07; });
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      mm.revert();
      spy.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);
}
