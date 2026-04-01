import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { AnimatePresence, motion } from "framer-motion";
import logoImg from "../assets/logo.jpg";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const isTrainerPage = location.pathname === "/trainer";

  const navLinks = useMemo(
    () => [
      { label: "Home", to: "/#home", section: "home", type: "hash" },
      { label: "About", to: "/#about", section: "about", type: "hash" },
      {
        label: "Programs",
        to: "/#programs",
        section: "programs",
        type: "hash",
      },
      { label: "Contact", to: "/#contact", section: "contact", type: "hash" },
      {
        label: "Location",
        to: "/#location",
        section: "location",
        type: "hash",
      },
      { label: "Trainer", to: "/trainer", section: "trainer", type: "route" },
    ],
    [],
  );

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!isHomePage) {
      if (isTrainerPage) setActiveSection("trainer");
      return;
    }

    const sectionIds = ["home", "about", "programs", "contact", "location"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.5, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isHomePage, isTrainerPage]);

  const closeMenu = () => setMenuOpen(false);

  const getDesktopLinkClasses = (item) => {
    const isActive =
      item.type === "route"
        ? location.pathname === item.to
        : isHomePage && activeSection === item.section;

    return `relative text-sm font-bold uppercase tracking-[0.18em] transition duration-300 ${
      isActive ? "text-[#F5E400]" : "text-white hover:text-[#F5E400]"
    }`;
  };

  const getMobileLinkClasses = (item) => {
    const isActive =
      item.type === "route"
        ? location.pathname === item.to
        : isHomePage && activeSection === item.section;

    return `text-3xl font-black uppercase tracking-[0.16em] transition duration-300 sm:text-4xl ${
      isActive ? "text-[#F5E400]" : "text-white hover:text-[#F5E400]"
    }`;
  };

  const renderDesktopLink = (item) => {
    if (item.type === "route") {
      return (
        <Link
          key={item.label}
          to={item.to}
          className={getDesktopLinkClasses(item)}
        >
          {item.label}
          {(location.pathname === item.to ||
            activeSection === item.section) && (
            <motion.span
              layoutId="desktopNavIndicator"
              className="absolute -bottom-2 left-0 h-[2px] w-full bg-[#F5E400]"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </Link>
      );
    }

    return (
      <HashLink
        key={item.label}
        smooth
        to={item.to}
        className={getDesktopLinkClasses(item)}
      >
        {item.label}
        {isHomePage && activeSection === item.section && (
          <motion.span
            layoutId="desktopNavIndicator"
            className="absolute -bottom-2 left-0 h-[2px] w-full bg-[#F5E400]"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </HashLink>
    );
  };

  const renderMobileLink = (item) => {
    if (item.type === "route") {
      return (
        <Link
          key={item.label}
          to={item.to}
          onClick={closeMenu}
          className={getMobileLinkClasses(item)}
        >
          {item.label}
        </Link>
      );
    }

    return (
      <HashLink
        key={item.label}
        smooth
        to={item.to}
        onClick={closeMenu}
        className={getMobileLinkClasses(item)}
      >
        {item.label}
      </HashLink>
    );
  };

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 md:px-10">
          <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-5">
            <Link
              to="/"
              className="flex min-w-0 items-center gap-3"
              onClick={closeMenu}
            >
              <img
                src={logoImg}
                alt="Mega Gym logo"
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#F5E400] sm:h-12 sm:w-12"
              />

              <div className="min-w-0">
                <div className="truncate text-lg font-black tracking-[0.14em] text-white sm:text-2xl">
                  <span className="text-[#F5E400]">MEGA</span>{" "}
                  <span className="text-white">GYM</span>
                </div>
                <div className="mt-0.5 truncate text-[9px] font-semibold tracking-[0.28em] text-white/60 sm:text-[10px]">
                  FITNESS CENTER
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex">
              {navLinks.map((item) => renderDesktopLink(item))}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition duration-300 hover:border-[#F5E400]/60 hover:text-[#F5E400] lg:hidden"
              aria-label="Open menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-screen flex-col px-6 py-6 sm:px-8"
            >
              <div className="flex items-center justify-between">
                <Link
                  to="/"
                  className="flex min-w-0 items-center gap-3"
                  onClick={closeMenu}
                >
                  <img
                    src={logoImg}
                    alt="Mega Gym logo"
                    className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#F5E400]"
                  />

                  <div className="min-w-0">
                    <div className="truncate text-xl font-black tracking-[0.14em] text-white">
                      <span className="text-[#F5E400]">MEGA</span>{" "}
                      <span className="text-white">GYM</span>
                    </div>
                    <div className="mt-0.5 truncate text-[10px] font-semibold tracking-[0.28em] text-white/60">
                      FITNESS CENTER
                    </div>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={closeMenu}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition duration-300 hover:border-[#F5E400]/60 hover:text-[#F5E400]"
                  aria-label="Close menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18 18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex flex-1 items-center justify-center">
                <nav className="flex w-full max-w-md flex-col items-center gap-6 text-center">
                  {navLinks.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 24 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.05 + index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {renderMobileLink(item)}
                    </motion.div>
                  ))}
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
