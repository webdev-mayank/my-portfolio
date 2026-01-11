import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contacts" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between">

          {/* LOGO */}
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="text-xl font-semibold tracking-wide text-white italic"
          >
            &lt;Mayank /&gt;
            {/* <p className="text-sm tracking-normal">Frontend developer</p> */}
          </NavLink>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex gap-10 text-sm">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `relative transition-all duration-300 ${
                      isActive
                        ? "text-cyan-400"
                        : "text-white/70 hover:text-white"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-white"
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300
        ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* SLIDE-IN MENU */}
      <aside
        className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] z-50
        bg-[#0b0f1a]/90 backdrop-blur-xl border-l border-cyan-400/20
        transition-transform duration-300 ease-out
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-5 right-5 text-white"
          aria-label="Close menu"
        >
          <X size={28} />
        </button>

        {/* MENU LINKS */}
        <ul className="h-full flex flex-col justify-center items-center gap-10 text-xl">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `relative transition-all duration-300 ${
                    isActive
                      ? "text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                      : "text-white/80 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
