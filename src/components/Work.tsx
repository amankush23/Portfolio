import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    id: "01",
    name: "AI-Based Driver Safety & Accident Risk Prediction",
    category: "AI / ML & Computer Vision",
    description:
      "🚗 Real-time driver monitoring system that predicts safety risks using AI. Detects drowsiness via facial landmarks, recognizes driver emotions, identifies foggy conditions 🌫️, monitors child safety 👶, and predicts accident risk 📊 — all through a live React dashboard with instant alerts ⚡.",
    tools:
      "React.js, Flask, Python, OpenCV, TensorFlow, XGBoost, EfficientNet-B0, MongoDB, REST APIs",
    image: "/images/traffic-ai.png",
    link: "https://github.com/amankush23",
    alt: "AI-based driver safety and accident risk prediction dashboard",
  },
  {
    id: "02",
    name: "ShopSphere",
    category: "Full-Stack E-commerce Platform",
    description:
      "🛒 A full-featured e-commerce platform with complete CRUD operations — Create products & accounts ➕, Read/browse catalogs 📖, Update carts, profiles & orders ✏️, Delete items & manage inventory 🗑️. Includes role-based auth 🔐, secure payments 💳, and seamless buyer-seller workflows.",
    tools:
      "React, Node.js, Express.js, MongoDB, JavaScript, Bootstrap, JWT Auth, Payment Gateway",
    image: "/images/shopsphere.png",
    link: "https://github.com/amankush23",
    alt: "ShopSphere full-stack e-commerce platform",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.id}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-description">{project.description}</p>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.alt}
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
