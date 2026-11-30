import { useEffect, useRef } from "react";
import { useRouter } from "@tanstack/react-router";

export function MotionSurface({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const currentRoot = root.current;
    if (!currentRoot) return;
    const element = currentRoot;
    const steps = Array.from(element.querySelectorAll<HTMLElement>(".process-step"));
    const nodes = Array.from(element.querySelectorAll<HTMLElement>(".journey-node"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new Set<HTMLElement>();
    const animations = new Map<Animation, Element>();
    const targets = new Map<HTMLElement, { kind: string; order: number }>();
    let observer: IntersectionObserver | null = null;
    let heroStarted = false;
    let frame = 0;

    element.querySelectorAll<HTMLElement>("[data-motion]").forEach((target) => {
      const kind = target.dataset.motion ?? "rise";
      if (kind === "cards") {
        target.querySelectorAll<HTMLElement>(".choice-card").forEach((card, order) => targets.set(card, { kind: "rise", order }));
      } else {
        targets.set(target, { kind, order: Number(target.dataset.motionOrder ?? 0) });
      }
    });

    function markSeen(target: HTMLElement) {
      seen.add(target);
      target.dataset.motionState = "seen";
      observer?.unobserve(target);
    }

    function animate(target: Element | null, keyframes: Keyframe[], duration = 700, delay = 0) {
      if (!target || preference.matches || typeof target.animate !== "function") return;
      try {
        const animation = target.animate(keyframes, { duration, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
        animations.set(animation, target);
        void animation.finished.then(() => {
          animations.delete(animation);
          // Return control to the stylesheet, including hover and focus states.
          animation.cancel();
        }, () => { animations.delete(animation); });
      } catch {
        // Animation is optional: the server-rendered content stays visible.
      }
    }

    function cancelAnimations(context?: Element) {
      animations.forEach((target, animation) => {
        if (!context || context.contains(target) || target.contains(context)) {
          animation.cancel();
          animations.delete(animation);
        }
      });
    }

    function expose(context: Element) {
      targets.forEach((_settings, target) => {
        if (context.contains(target) || target.contains(context)) markSeen(target);
      });
      cancelAnimations(context);
    }

    function exposeHash() {
      if (!window.location.hash) return;
      try {
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (target && element.contains(target)) expose(target);
      } catch { /* An invalid fragment must not interrupt the page. */ }
    }

    function exposeViewport() {
      targets.forEach((_settings, target) => {
        const bounds = target.getBoundingClientRect();
        if (bounds.top < window.innerHeight && bounds.bottom > 0) expose(target);
      });
      exposeHash();
    }

    function onFocus(event: FocusEvent) {
      if (event.target instanceof Element) expose(event.target);
    }

    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) exposeViewport();
    }

    function reveal(target: HTMLElement, kind: string, order: number) {
      markSeen(target);
      if (target.contains(document.activeElement)) return;
      if (kind === "journey") {
        const path = target.querySelector<SVGPathElement>(".journey-line");
        if (path) {
          const length = path.getTotalLength();
          animate(path, [
            { strokeDasharray: `${length} ${length}`, strokeDashoffset: String(length) },
            { strokeDasharray: `${length} ${length}`, strokeDashoffset: "0" },
          ], 1100);
        }
        target.querySelectorAll(".journey-node").forEach((node, index) => {
          animate(node, [{ opacity: .35 }, { opacity: 1 }], 650, index * 90);
        });
      } else if (kind === "service") {
        animate(target.querySelector(".service-visual-base"), [{ opacity: .6, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], 800);
        animate(target.querySelector(".service-visual-panel"), [{ opacity: .2, translate: "18px 16px" }, { opacity: 1, translate: "0 0" }], 850, 100);
      } else {
        animate(target, [{ opacity: 0, translate: "0 20px" }, { opacity: 1, translate: "0 0" }], 700, Math.min(order, 2) * 80);
      }
    }

    function highlight(index: number) {
      [steps, nodes].forEach((items) => items.forEach((item, itemIndex) => {
        const value = itemIndex === index ? "true" : "false";
        if (item.getAttribute("data-highlighted") !== value) item.setAttribute("data-highlighted", value);
      }));
    }

    function update() {
      frame = 0;
      const bounds = steps.map((step) => step.getBoundingClientRect());
      if (!bounds.some((box) => box.bottom > 0 && box.top < window.innerHeight)) return;
      let nearest = 0;
      let distance = Infinity;
      bounds.forEach((box, index) => {
        const nextDistance = Math.abs(box.top + box.height / 2 - window.innerHeight * .55);
        if (nextDistance < distance) { nearest = index; distance = nextDistance; }
      });
      highlight(nearest);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      frame = 0;
    }

    function setup() {
      stop();
      observer?.disconnect();
      observer = null;
      cancelAnimations();
      highlight(0);
      if (heroStarted || window.scrollY > 8 || window.location.hash) {
        exposeViewport();
      } else {
        targets.forEach(({ kind }, target) => {
          const bounds = target.getBoundingClientRect();
          if (kind !== "journey" && bounds.top < window.innerHeight && bounds.bottom > 0) markSeen(target);
        });
      }
      if (preference.matches) { heroStarted = true; return; }
      if (steps.length) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule, { passive: true });
        schedule();
      }
      if (typeof IntersectionObserver !== "function" || typeof Element.prototype.animate !== "function") return;

      try {
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            const target = entry.target as HTMLElement;
            if (!entry.isIntersecting || seen.has(target) || preference.matches) return;
            const settings = targets.get(target);
            if (settings) reveal(target, settings.kind, settings.order);
          });
        }, { threshold: .01, rootMargin: "0px 0px 64px 0px" });

        targets.forEach(({ kind }, target) => {
          if (kind === "hero" || kind === "hero-image") return;
          if (!seen.has(target) && target.getClientRects().length) observer?.observe(target);
        });

        if (!heroStarted && window.scrollY < 8 && !window.location.hash && document.visibilityState === "visible") {
          targets.forEach(({ kind, order }, target) => {
            if (kind === "hero-image") {
              animate(target, [{ transform: "scale(1.035)" }, { transform: "scale(1)" }], 1600);
            } else if (kind === "hero") {
              animate(target, [{ opacity: .85, translate: "0 12px" }, { opacity: 1, translate: "0 0" }], 700, Math.min(order, 2) * 90);
            }
          });
        }
        heroStarted = true;
      } catch {
        observer?.disconnect();
        observer = null;
        cancelAnimations();
      }
    }

    setup();
    preference.addEventListener("change", setup);
    element.addEventListener("focusin", onFocus);
    window.addEventListener("hashchange", exposeHash);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", exposeViewport);
    const unsubscribeNavigation = router.subscribe("onResolved", exposeHash);
    element.dataset.motionReady = "true";
    return () => {
      delete element.dataset.motionReady;
      stop();
      observer?.disconnect();
      cancelAnimations();
      preference.removeEventListener("change", setup);
      element.removeEventListener("focusin", onFocus);
      window.removeEventListener("hashchange", exposeHash);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", exposeViewport);
      unsubscribeNavigation();
    };
  }, [router]);

  return <div ref={root} className="motion-surface">{children}</div>;
}
