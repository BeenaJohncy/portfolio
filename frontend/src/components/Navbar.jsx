
import { useEffect, useState } from "react";
import { DownloadIcon } from "lucide-react";
import logo from "../assets/logo.webp";

const LINKS = ["About", "Experience", "Projects", "Skills", "Contact"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      let current = "";

      if (window.scrollY >= 50) {
        LINKS.forEach((item) => {
          const id = item.toLowerCase();
          const el = document.getElementById(id);

          if (el && el.getBoundingClientRect().top <= 150) {
            current = id;
          }
        });
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[91%] max-w-8xl">
      <div
        className={`flex items-center justify-between px-4 sm:px-6 py-2 rounded-full border transition-all duration-500 ${
          scrolled
            ? "bg-[#0B1220]/80 backdrop-blur-xl border-teal-500/20 shadow-[0_0_40px_-10px_rgba(45,212,191,0.25)]"
            : "bg-[#0B1220]/50 backdrop-blur-lg border-teal-900/40"
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 sm:gap-3">
          <img
            src={logo}
            alt="Logo"
            className="w-9 h-9 sm:w-11 sm:h-11 object-contain"
          />
          <span className="text-white text-base sm:text-xl font-bold">
            Beena Johncy
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-1 text-sm">
          {LINKS.map((item) => {
            const id = item.toLowerCase();
            const active = activeSection === id;

            return (
              <a
                key={item}
                href={`#${id}`}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  active
                    ? "bg-teal-500/15 text-teal-400"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item}
              </a>
            );
          })}

          <span className="w-px h-6 bg-gray-700 mx-2" />

          {/* Resume Download */}
          <a
            href="/Beena-Resume.pdf"
            download="Beena_Johncy_Resume.pdf"
            className="
              flex items-center gap-2 font-semibold
              border border-teal-500/50 text-teal-400
              px-4 py-2 rounded-full bg-teal-500/10
              transition-all hover:bg-teal-400 hover:text-black
            "
          >
            <DownloadIcon size={16} />
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
