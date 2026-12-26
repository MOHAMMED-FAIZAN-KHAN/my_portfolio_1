import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useScrollStory = () => {
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let resizeTimer;

    const context = gsap.context(() => {
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      gsap.set(".story-avatar", { autoAlpha: 1 });

      const heroStory = document.querySelector(".hero-about-story");

      if (heroStory && !reducedMotion.matches) {
        gsap.set(".about-copy", { autoAlpha: 0, y: desktop ? 45 : 28 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: heroStory,
              start: "top top",
              end: desktop ? "+=110%" : "+=75%",
              scrub: true,
              pin: true,
              anticipatePin: 1,
            },
          })
          .fromTo(
            ".hero-copy",
            { y: 0, opacity: 1, scale: 1 },
            {
              y: desktop ? -105 : -55,
              opacity: 0,
              scale: 0.94,
              duration: 0.58,
              ease: "none",
            },
            0
          )
          .fromTo(
            ".about-copy",
            { y: desktop ? 45 : 28, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.72, ease: "none" },
            0.22
          )
          .to(
            ".story-avatar",
            { autoAlpha: 0, duration: 0.1, ease: "none" },
            0.9
          );
      } else if (heroStory) {
        ScrollTrigger.create({
          trigger: heroStory,
          start: "bottom top",
          onLeave: () => gsap.set(".story-avatar", { autoAlpha: 0 }),
          onEnterBack: () => gsap.set(".story-avatar", { autoAlpha: 1 }),
        });
      }

      const workViewport = document.querySelector(".work-track-viewport");
      const workTrack = workViewport?.querySelector(".work-track");
      const workDots = workViewport?.querySelectorAll(".work-dot");

      if (workViewport && workTrack && workDots?.length && desktop && !reducedMotion.matches) {
        const horizontalTravel = () =>
          Math.max(0, workTrack.scrollWidth - workViewport.clientWidth);

        gsap.to(workTrack, {
          x: () => -horizontalTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: workViewport,
            start: "top top",
            end: () => `+=${horizontalTravel()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const activeIndex = Math.round(self.progress * (workDots.length - 1));

              workDots.forEach((dot, index) => {
                dot.classList.toggle("on", index === activeIndex);
              });
            },
          },
        });
      }

      const experienceSection = document
        .querySelector("#education")
        ?.closest("section");
      if (experienceSection && !reducedMotion.matches) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: experienceSection,
              start: "top 85%",
              end: "top 25%",
              scrub: 1,
              pin: false,
              anticipatePin: false,
            },
          })
          .fromTo(
            experienceSection.querySelectorAll("h2, p, .vertical-timeline-element"),
            { y: desktop ? 75 : 40, opacity: 0, x: (index) => (index % 2 ? 40 : -40) },
            {
              y: 0,
              opacity: 1,
              x: 0,
              ease: "power2.out",
              stagger: desktop ? 0.06 : 0.03,
            },
            0
          );
      }

      ScrollTrigger.refresh();
    });

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh(true);
      }, 120);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(resizeTimer);
      context.revert();
    };
  }, []);
};

export default useScrollStory;
