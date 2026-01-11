import { useEffect, useState } from "react";
import { Link } from 'react-router'
// import Particles from "./Particles";
// import Navbar from "./Navbar"

const taglines = [
  "Frontend Developer",
  "Where code meets creativity",
  "Crafting responsive & user-friendly web experiences",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [char, setChar] = useState(0);

  // Typing animation
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (char < taglines[index].length) {
        setText((prev) => prev + taglines[index][char]);
        setChar(char + 1);
      } else {
        setTimeout(() => {
          setText("");
          setChar(0);
          setIndex((prev) => (prev + 1) % taglines.length);
        }, 1800);
      }
    }, 70);

    return () => clearTimeout(timeout);
  }, [char, index]);

  
  return (
    // <section className="relative h-screen w-full overflow-hidden text-white text-center">
    <section className="relative w-full min-h-screen overflow-hidden text-white text-center px-4 sm:px-6 lg:px-16 pt-20 pb-8 cursor-default">
    
      {/* Background particles */}
      {/* <Particles /> */}

      {/* Content Wrapper */}
      <div className="relative flex flex-col items-center justify-center px-5 sm:px-8 h-full mt-10">
        
        <p className="mb-4 text-sm font-semibold sm:text-sm tracking-[3px] uppercase text-indigo-300">
          Web Experience With Mayank
        </p>
        <div className="min-h-[12.5vw] w-[70vw] flex justify-center items-center">
        <h1
          className="
            text-center font-bold leading-tight
            text-[1.9rem]
            sm:text-[2.3rem]
            md:text-[3rem]
            lg:text-[3.8rem]
            xl:text-[4.2rem]
          "
        >
          {text}
          <span className="text-indigo-400 animate-pulse">|</span>
        </h1>
        </div>
        <p className="mt-5 max-w-xl font=semibold text-center text-sm sm:text-base text-gray-400">
          Building fast, modern & scalable web interfaces.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex w-full max-w-md flex-col gap-4 sm:flex-row sm:justify-center">
          <Link to="/projects"
            className="
              w-full sm:w-auto
              rounded-full px-8 py-3 text-center font-medium transition
              bg-linear-to-r from-indigo-500 to-cyan-400 text-black
              hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(99,102,241,0.4)]
            "
          >
            View Work
          </Link>

          <Link to="/contacts"
            className="
              w-full sm:w-auto
              rounded-full px-8 py-3 text-center font-medium transition
              border border-indigo-400 text-indigo-400
              hover:bg-indigo-400 hover:text-black
            "
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
