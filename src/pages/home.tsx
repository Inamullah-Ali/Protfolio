import { Link } from "react-router";
import Heading from "../components/heading";
import About from "../components/about";
import Services from "../components/services";
import Projects from "../components/project";
import Experienc from "../components/experience";
import Bottum from "../components/bottum";
import {Brush,Cloud,Laptop,List,Rocket,ShoppingCart,Smartphone,} from "lucide-react";
import type { IProject } from "../types/project";
import type { IService } from "../types/service";
import type { Iexperience } from "../types/experience";

export default function Home() {
  const projects: IProject[] = [
    {
      icon: ShoppingCart,
      heading: "Web Devlopment",
      description:
        "A fully responsive e-commerce platform with product filtering cart functionality and secure checkout process",
      tech: [{ name: "HTML/CSS" }, { name: "HTML/CSS" }, { name: "Nods.js" }],
    },
    {
      icon: List,
      heading: "Task Management App",
      description:
        "A productivity application for managing tasks with drag-and-drop functionality and real-time updates.",
      tech: [{ name: "React" }, { name: "HTML/CSS" }, { name: "Nods.js" }],
    },
    {
      icon: Cloud,
      heading: "Weather Dashboard",
      description:
        "A weather application with location based forecasts, atractive maps and detailed weather analytics.",
      tech: [{ name: "HTML/CSS" }, { name: "Vite" }, { name: "JavaScript" }],
    },
  ];
  let services: IService[] = [
    {
      icon: Laptop,
      heading: "Web development",
      description:
        "Custom website development using modren technology like React, Vite.js and resposive framework to creating fast scalable web application.",
    },
    {
      icon: Smartphone,
      heading: "Resposive Design",
      description:
        "Creating website that work properly on all devices and screen sizes, ensuring optional user experience accross plateforms.",
    },
    {
      icon: Brush,
      heading: "UI/UX Design",
      description:
        "Design intutive user interface with focus on user experience, accesability and modren design principles.",
    },
    {
      icon: Rocket,
      heading: "Performance & Optimization",
      description:
        "Optimizing website performance throgh code spliting, lazy loading and other techniques to ensure fast loading timers.",
    },
  ];
  const experience: Iexperience[] = [
    {
      heading: "2025",
      items: [
        {
          heading: "senior App Developer",
          explain: "software engineer at vercel",
          items:[
            {
              heading: "Jr. App Developer",
              explain: "software engineer at vercel"
            }
          ]
        },
      ],
    },
    {
      heading: "2024",
      items: [
        {
          heading: "Sr. Web Developer",
          explain: "software engineer at vercel",
          items: [
            {
              heading: "Jr. Web Developer",
              explain: "software engineer at vercel",
            },
          ],
        },
        {
          heading: "Full Stack Developer",
          explain: "software engineer at vercel"
        },
        {
          heading: "Sr. Web Developer",
          explain: "software engineer at vercel",
          items: [
            {
              heading: "Jr. Web Developer",
              explain: "software engineer at vercel",
            },
          ],
        },
      ],
    },
  ];
  return (
    <>
      <div>
        <About />
      </div>
      <Link to={'/projects'}>
            <div>
        <Heading heading={"My Services"} />
      </div>
      </Link>
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-14 px-4 md:px-20 py-16 bg-light">
        {services.map((service, index) => (
          <Services
            key={index}
            icon={service.icon}
            heading={service.heading}
            description={service.description}
          />
        ))}
      </div>
      <div>
        <Heading heading={"My Projects (" + projects.length + ")"} />
      </div>
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-14 px-4 md:px-20 py-16 bg-light">
        {projects.map((proj, index) => (
          <Projects
            key={index}
            icon={proj.icon}
            heading={proj.heading}
            description={proj.description}
            tech={proj.tech}
            tools={proj.tools}
          />
        ))}
      </div>
      <div>
        <Heading heading={"Experience "} />
      </div>
      <div className="bg-light">
        {experience.map((expe, index) => (
          <Experienc key={index} heading={expe.heading} items={expe.items} />
        ))}
      </div>
      <div>
        <Heading heading={"Get In Touch"} />
      </div>
      <div>
        <Bottum />
      </div>
      </>
  );
}
