import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  {
  name: "S.W.A.C.H.",
  category: "Civic Technology · Deployed",
  tools: "AI, Web Development, Maps, Automation",
  image: "/images/swach.png",
  link: "https://swachnavsari.vercel.app/",
},
  {
    name: "Sahaay",
    category: "Community Platform · In Development",
    tools: "PHP, MySQL, HTML, CSS",
    image: "/images/sahaay.png",
  },
  {
    name: "CORVEX",
    category: "Local AI Assistant · In Development",
    tools: "Python, Ollama, AI, Voice Technology",
    image: "/images/corvex.png",
  },
  {
    name: "VoxSentinel",
    category: "Voice Security · Prototype",
    tools: "PHP, MongoDB, AI, Voice Technology",
    image: "/images/voxsentinal.png",
  },
];

const Work = () => {
  useGSAP(() => {
  const workSection = document.querySelector(".work-section");
  const workFlex = document.querySelector(".work-flex");

  if (!workSection || !workFlex) return;

  const getDistance = () => {
  const cards = workFlex.querySelectorAll(".work-box");

  if (!cards.length) return 0;

  const lastCard = cards[cards.length - 1] as HTMLElement;

  return Math.max(
    0,
    lastCard.offsetLeft +
      lastCard.offsetWidth -
      workFlex.clientWidth
  );
};

  const animation = gsap.to(workFlex, {
    x: () => -getDistance(),
    ease: "none",
    scrollTrigger: {
      trigger: workSection,
      start: "top top",
      end: () => `+=${getDistance()}`,
      scrub: 1,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      id: "work",
    },
  });

  const refresh = () => ScrollTrigger.refresh();

  workFlex.querySelectorAll("img").forEach((img) => {
    img.addEventListener("load", refresh);
  });

  ScrollTrigger.refresh();

  return () => {
    workFlex.querySelectorAll("img").forEach((img) => {
      img.removeEventListener("load", refresh);
    });

    animation.scrollTrigger?.kill();
    animation.kill();
  };
}, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>

                <h4>Tools & Technologies</h4>
                <p>{project.tools}</p>
              </div>

              <WorkImage
  image={project.image}
  alt={project.name}
  link={project.link}
/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;