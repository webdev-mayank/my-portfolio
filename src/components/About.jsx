import React from "react";
import avatarImage from "/Avatar.jpg";


const About = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-16 pt-20 pb-6 cursor-default">
      {/* Floating background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(59,130,246,0.15),transparent_60%)]" />

      {/* Main container */}
      <div className="relative max-w-7xl w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-[0_0_80px_rgba(139,92,246,0.15)] p-6 sm:p-10 lg:p-14">
        {/* Section heading */}
        <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wide text-white mb-10">
          <span className="text-violet-400">&lt;</span>
          About Me
          <span className="text-violet-400"> /&gt;</span>
        </h2>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(99,102,241,0.3)] max-w-sm sm:max-w-md">
              <img
                src={avatarImage}
                alt="Developer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text content */}
          <div className="text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
              Hello, I&apos;m <span className="text-violet-400">Mayank</span>
            </h3>

            <p className="text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 text-sm sm:text-base">
              I&apos;m a passionate frontend web developer specializing in building fast,
              responsive, and user-friendly websites. With expertise in HTML,
              CSS, JavaScript, and modern frameworks, I bring ideas to life on
              the web.
            </p>

            {/* Feature cards */}
            {/* Horizontal scrolling cards */}
            <div className="relative mt-8">
              {/* <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth
                  [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"> */}
              <div
                className="flex gap-4 overflow-x-auto overflow-y-visible pb-6 pt-4 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {[
                  {
                    icon: "🔥",
                    title: "Passionate Coder",
                    desc: "Creating high-performance and scalable websites",
                    color: "text-violet-400",
                  },
                  {
                    icon: "💡",
                    title: "Creative Solutions",
                    desc: "Turning ideas into engaging digital experiences",
                    color: "text-blue-400",
                  },
                  {
                    icon: "⚙️",
                    title: "Modern Tech",
                    desc: "Building with React, Tailwind CSS, and more",
                    color: "text-indigo-400",
                  },
                  {
                    icon: "🚀",
                    title: "Fast Delivery",
                    desc: "Optimized workflow for rapid project completion",
                    color: "text-pink-400",
                  },
                  {
                    icon: "🧠",
                    title: "Problem Solver",
                    desc: "Logical and scalable solution-driven approach",
                    color: "text-emerald-400",
                  },
                ].map((card, index) => (
                  <div 
                   key={index}
                   className="snap-start min-w-60 shrink-0 px-4">
                    <div
                      className="
                       bg-white/5 border border-white/10 rounded-xl p-4 transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] ">

                      <div className={`${card.color} text-2xl mb-2`}>
                        {card.icon}
                      </div>
                      <h4 className="text-white font-medium mb-1">
                        {card.title}
                      </h4>
                      <p className="text-gray-400 text-sm">{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Scroll hint */}
              <p className="text-gray-500 text-xs mt-2 text-center sm:hidden">
                ← Swipe to explore →
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
