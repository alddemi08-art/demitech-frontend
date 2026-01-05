import { NavLink } from "react-router-dom";
import { useState } from "react";

const navLinkClass = ({ isActive }) =>
  `
  text-sm tracking-wide whitespace-nowrap
  ${isActive ? "text-purple-400" : "text-gray-300 hover:text-white"}
  `;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="bg-black border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center">

          {/* CLICKABLE LOGO */}
          <NavLink
            to="/"
            className="text-xl font-bold text-white hover:text-purple-400 whitespace-nowrap"
          >
            DemiTech
          </NavLink>

          {/* DESKTOP NAV (ONLY lg+) */}
          <nav className="hidden lg:flex items-center gap-10 ml-auto">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/services" className={navLinkClass}>What we do</NavLink>
            <NavLink to="/projects" className={navLinkClass}>Projects</NavLink>
            <NavLink to="/training" className={navLinkClass}>Training</NavLink>
            <NavLink to="/managed-services" className={navLinkClass}>Managed</NavLink>
            <NavLink to="/about" className={navLinkClass}>Who we are</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

          {/* BURGER MENU (below lg) */}
          <button
            className="lg:hidden ml-auto text-white text-2xl"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </header>

      {/* ================= MOBILE OVERLAY ================= */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black">

          {/* Mobile Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className="text-xl font-bold text-white hover:text-purple-400 whitespace-nowrap"
            >
              DemiTech
            </NavLink>

            <button
              className="text-white text-2xl"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          {/* Mobile Nav Links */}
          <nav className="flex flex-col px-6 py-10 space-y-8">
            <NavLink to="/" onClick={() => setOpen(false)} className={navLinkClass}>Home</NavLink>
            <NavLink to="/services" onClick={() => setOpen(false)} className={navLinkClass}>What we do</NavLink>
            <NavLink to="/projects" onClick={() => setOpen(false)} className={navLinkClass}>Projects</NavLink>
            <NavLink to="/training" onClick={() => setOpen(false)} className={navLinkClass}>Training</NavLink>
            <NavLink to="/managed-services" onClick={() => setOpen(false)} className={navLinkClass}>Managed Services</NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)} className={navLinkClass}>Who we are</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)} className={navLinkClass}>Contact</NavLink>
          </nav>
        </div>
      )}
    </>
  );
}
