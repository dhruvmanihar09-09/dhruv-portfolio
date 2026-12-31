
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

gsap.registerPlugin(SplitText);

export function initialFX() {
  document.body.style.overflowY = "auto";

  smoother?.paused(false);

  document.querySelector("main")?.classList.add("main-active");

  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  // Animate the actual landing text elements.
  const landingElements = gsap.utils.toArray<HTMLElement>(
    ".landing-info h3, .landing-intro h2, .landing-intro h1"
  );

  if (landingElements.length) {
    const landingText = new SplitText(landingElements, {
      type: "chars,lines",
      linesClass: "split-line",
    });

    if (landingText.chars.length) {
      gsap.fromTo(
        landingText.chars,
        { opacity: 0, y: 80, filter: "blur(5px)" },
        {
          opacity: 1,
          duration: 1.2,
          filter: "blur(0px)",
          ease: "power3.inOut",
          y: 0,
          stagger: 0.025,
          delay: 0.3,
        }
      );
    }
  }

  // Animate the actual highlighted landing text.
  const highlight = document.querySelector(".landing-info-highlight");

  if (highlight) {
    gsap.fromTo(
      highlight,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power1.inOut",
        y: 0,
        delay: 0.8,
      }
    );
  }

  // Animate only elements that actually exist.
  const fadeElements = gsap.utils.toArray<HTMLElement>(
    ".header, .icons-section, .nav-fade"
  );

  if (fadeElements.length) {
    gsap.fromTo(
      fadeElements,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power1.inOut",
        delay: 0.1,
      }
    );
  }
}
