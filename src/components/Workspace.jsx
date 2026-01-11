import React from "react";
import { Forward } from "lucide-react";
import projectImage_1 from "/Art-gallery.jpg"
import projectImage_2 from "/Typing-tester.jpg"
import projectImage_3 from "/Startup-page.jpg"

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A sleek, responsive portfolio for client showcasing there art work.",
    image:
      projectImage_1,
    tech: ["React.js", "Tailwind CSS", "JavaScript"],
    address:"https://webdev-mayank.github.io/Art-gallery/",
  },
  {
    title: "Typing Speed Test",
    description:
      "A fully-featured typing speed test web application.",
    image:
      projectImage_2,
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    address:"https://keyblazebymayank.netlify.app/",
  },
  {
    title: "Startup Landing Page",
    description:
      "A modern, conversion-focused landing page teaser for a startup.",
    image:
      projectImage_3,
    tech: ["HTML", "CSS", "JavaScript"],
    address:"https://info-citymiles.netlify.app/",
  },
];

const Projects = () => {
  return (
    <section className="relative w-full pt-16 pb-3 px-4 overflow-hidden cursor-default">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_60%)]"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white">
            &lt; Projects /&gt;
          </h2>
          <p className="mt-3 text-gray-400 text-sm sm:text-base">
            Some of my recent work
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-xl p-1">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-110 rounded"
                />
              </div>

              {/* Content */}
              <div className="mt-4">
                <div className="flex gap-3 items-center">
                <h3 className="text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <a href={project.address}
                target="_blank"
                rel="noreferrer"
                >
                  <Forward color="#fff" />
                </a>
                </div>
                <p className="mt-2 text-sm text-gray-400">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-14 flex justify-center">
          <a 
          href="https://github.com/repos?q=owner%3A%40me"
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-white/20 px-8 py-3 text-sm font-medium text-white transition hover:bg-white/10 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            View More Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;