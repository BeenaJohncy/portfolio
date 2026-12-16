
import { useEffect, useState } from "react";
import { DownloadIcon, MenuIcon, XIcon } from "lucide-react";
import logo from "../assets/logo.webp";

const LINKS = ["About", "Experience", "Projects", "Skills", "Contact"];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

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

  // Mobile menu: close on Escape, and when the viewport grows to the desktop layout
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setMenuOpen(false);
    // Tap/click outside the navbar closes the menu
    const onPointer = (e) => !e.target.closest("nav") && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      mq.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  return (
    <nav
      aria-label="Primary"
      className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[91%] max-w-7xl"
    >

      <div
        className={`flex items-center justify-between gap-3 px-3 sm:px-6 py-2 rounded-full border transition-all duration-500 ${
          scrolled
            ? "bg-[#0B1220]/80 backdrop-blur-xl border-teal-500/20 shadow-[0_0_40px_-10px_rgba(45,212,191,0.25)]"
            : "bg-[#0B1220]/50 backdrop-blur-lg border-teal-900/40"
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img
            src={logo}
            alt="Logo"
            className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 object-contain"
          />
          <span className="text-white text-base sm:text-xl font-bold whitespace-nowrap">
            Beena Johncy
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 text-sm whitespace-nowrap">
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

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden grid h-10 w-10 shrink-0 place-items-center rounded-full border border-teal-900/60 text-gray-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-400"
        >
          {menuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {/* Mobile / tablet menu panel */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-teal-500/20 bg-[#0B1220]/95 p-3 shadow-[0_0_40px_-10px_rgba(45,212,191,0.25)] backdrop-blur-xl motion-safe:animate-line-in"
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((item) => {
              const id = item.toLowerCase();
              const active = activeSection === id;

              return (
                <li key={item}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "true" : undefined}
                    className={`flex items-center rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                      active
                        ? "bg-teal-500/15 text-teal-400"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="/Beena-Resume.pdf"
            download="Beena_Johncy_Resume.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-2xl border border-teal-500/50 bg-teal-500/10 px-4 py-3.5 font-semibold text-teal-400 transition-all hover:bg-teal-400 hover:text-black"
          >
            <DownloadIcon size={16} />
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
