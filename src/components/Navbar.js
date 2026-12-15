
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaChevronRight,
  FaWhatsapp,
  FaGlobe,
  FaHome,
  FaImages,
  FaCar,
  FaEnvelope,
  FaMapMarkedAlt,
  FaSuitcase,
  FaCompass,
} from "react-icons/fa";

import safarilinklogo from "../assets/safarilinklogo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const langRef = useRef(null);
  const mobileLangRef = useRef(null);
  const desktopDestRef = useRef(null);

  const location = useLocation();
  const { t } = useTranslation();

  const languages = [
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "de", name: "German", flag: "🇩🇪" },
    { code: "es", name: "Spanish", flag: "🇪🇸" },
  ];

  const destinations = [
    ["Aberdare National Park", "/aberdare"],
    ["Meru National Park", "/meru"],
    ["Amboseli National Park", "/amboseli"],
    ["Nairobi National Park", "/nairobipark"],
    ["Mount Kenya", "/mountkenya"],
    ["Hell’s Gate", "/hellsgate"],
    ["Tsavo East", "/tsavoeast"],
    ["Tsavo West", "/tsavowest"],
    ["Lake Nakuru", "/lakenakuru"],
  ];

  const navLinks = [
    { name: t("home"), path: "/", icon: <FaHome /> },
    { name: "About", path: "/about", icon: <FaCompass /> },
    { name: t("gallery"), path: "/gallery", icon: <FaImages /> },
    { name: "Packages", path: "/packages", icon: <FaSuitcase /> },
    { name: t("vehicles"), path: "/vehicles", icon: <FaCar /> },
    { name: t("contact"), path: "/contact", icon: <FaEnvelope /> },
  ];

  const current =
    languages.find(
      (x) => x.code === i18n.language?.split("-")[0]
    ) || languages[0];

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollHeight > 0
          ? (window.scrollY / scrollHeight) * 100
          : 0;

      setProgress(Math.min(100, Math.max(0, percentage)));
      setScrolled(window.scrollY > 35);
    };

    const handleOutsideClick = (e) => {
      if (
        langRef.current &&
        !langRef.current.contains(e.target)
      ) {
        setLangOpen(false);
      }

      if (
        mobileLangRef.current &&
        !mobileLangRef.current.contains(e.target)
      ) {
        setLangOpen(false);
      }

      if (
        desktopDestRef.current &&
        !desktopDestRef.current.contains(e.target)
      ) {
        setDestOpen(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMenuOpen(false);
    setMobileDestOpen(false);
    setDestOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem("lang", code);
    setLangOpen(false);
    setMenuOpen(false);
  };

  const closeMobile = () => {
    setMenuOpen(false);
    setMobileDestOpen(false);
    setLangOpen(false);
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  const destinationsActive = destinations.some(([, path]) =>
    isActive(path)
  );

  const otherNavLinks = navLinks.filter(
    (item) => item.path !== "/" && item.path !== "/about"
  );

  return (
    <>
      {/* SCROLL PROGRESS */}
      <div className="fixed left-0 top-0 z-[1000] h-[3px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F4D77B] to-[#D4AF37] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* NAVBAR */}
      <nav
        className={`fixed left-0 top-0 z-[500] w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-[#D4AF37]/20 bg-[#071e13]/95 shadow-[0_10px_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
            : "border-b border-white/10 bg-[#071e13]/75 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-8">
          <div className="flex h-[76px] items-center justify-between gap-4">

            {/* LOGO */}
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-3"
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-[#D4AF37]/20 blur-md transition-all group-hover:bg-[#D4AF37]/40" />

                <img
                  src={safarilinklogo}
                  alt="Renlen Tours and Safaris"
                  className="relative h-11 w-11 rounded-full border-2 border-[#D4AF37] object-cover shadow-lg sm:h-12 sm:w-12"
                />
              </div>

              <div className="leading-tight">
                <h2 className="text-base font-bold tracking-wide text-white transition-colors group-hover:text-[#F4D77B] sm:text-lg">
                  Renlen Tours
                </h2>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] sm:text-[10px]">
                  Safari Adventures
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden min-w-0 flex-1 items-center justify-end gap-1 lg:flex">

              {/* HOME */}
              <Link
                to="/"
                className={`nav-link ${isActive("/") ? "nav-active" : ""}`}
              >
                {t("home")}
              </Link>

              {/* ABOUT */}
              <Link
                to="/about"
                className={`nav-link ${
                  isActive("/about") ? "nav-active" : ""
                }`}
              >
                About
              </Link>

              {/* DESTINATIONS DROPDOWN */}
              <div
                className="relative"
                ref={desktopDestRef}
                onMouseEnter={() => setDestOpen(true)}
                onMouseLeave={() => setDestOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDestOpen(!destOpen)}
                  className={`nav-link flex items-center gap-2 ${
                    destinationsActive || destOpen ? "nav-active" : ""
                  }`}
                  aria-expanded={destOpen}
                >
                  {t("destinations")}

                  <FaChevronDown
                    className={`text-[9px] transition-transform duration-300 ${
                      destOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* DESTINATIONS MENU */}
                <div
                  className={`absolute left-0 top-full w-[440px] pt-4 transition-all duration-300 ${
                    destOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-3 opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#0b2417] shadow-2xl">

                    <div className="border-b border-white/10 bg-gradient-to-r from-[#123a25] to-[#0b2417] p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                          <FaCompass />
                        </div>

                        <div>
                          <h3 className="font-bold text-white">
                            Explore Kenya
                          </h3>

                          <p className="mt-1 text-xs text-gray-400">
                            Discover incredible safari destinations
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1 p-3">
                      {destinations.map(([name, path]) => (
                        <Link
                          key={path}
                          to={path}
                          onClick={() => setDestOpen(false)}
                          className={`flex items-center justify-between gap-2 rounded-lg px-3 py-3 text-xs transition-all duration-200 ${
                            isActive(path)
                              ? "bg-[#D4AF37]/15 text-[#F4D77B]"
                              : "text-gray-300 hover:bg-white/5 hover:text-[#F4D77B]"
                          }`}
                        >
                          <span>{name}</span>
                          <FaChevronRight className="shrink-0 text-[9px] opacity-50" />
                        </Link>
                      ))}
                    </div>

                    <div className="border-t border-white/10 px-5 py-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#D4AF37]">
                        Experience the beauty of Africa
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GALLERY, PACKAGES, VEHICLES, CONTACT */}
              {otherNavLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${
                    isActive(item.path) ? "nav-active" : ""
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              {/* DESKTOP LANGUAGE SELECTOR */}
              <div className="relative ml-1 shrink-0" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-gray-200 transition-all hover:border-[#D4AF37]/50 hover:text-[#F4D77B]"
                  aria-expanded={langOpen}
                >
                  <FaGlobe className="text-[#D4AF37]" />
                  <span>{current.flag}</span>
                  <span>{current.code.toUpperCase()}</span>
                  <FaChevronDown className="text-[9px]" />
                </button>

                <div
                  className={`absolute right-0 top-full z-[600] mt-3 w-40 overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#0b2417] shadow-2xl transition-all duration-200 ${
                    langOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-2 opacity-0 pointer-events-none"
                  }`}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => changeLanguage(lang.code)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                        current.code === lang.code
                          ? "bg-[#D4AF37]/15 text-[#F4D77B]"
                          : "text-gray-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>

                      {current.code === lang.code && (
                        <span className="ml-auto text-[#D4AF37]">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* BOOKING BUTTON */}
              <a
                href="https://wa.me/254717554177"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#082d19] shadow-lg shadow-[#D4AF37]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8C65A] hover:shadow-[#D4AF37]/30 xl:px-5 xl:text-sm"
              >
                <FaWhatsapp className="text-base" />
                {t("book")}
              </a>
            </div>

            {/* TABLET / MOBILE CONTROLS */}
            <div className="flex shrink-0 items-center gap-3 lg:hidden">

              {/* MOBILE LANGUAGE */}
              <div className="relative" ref={mobileLangRef}>
                <button
                  type="button"
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white"
                  aria-expanded={langOpen}
                >
                  <span>{current.flag}</span>
                  <span>{current.code.toUpperCase()}</span>
                  <FaChevronDown className="text-[9px]" />
                </button>

                {langOpen && (
                  <div className="absolute right-0 top-full z-[600] mt-3 w-40 overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#0b2417] shadow-2xl">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => changeLanguage(lang.code)}
                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-200 transition-colors hover:bg-white/5"
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* MENU BUTTON */}
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-white/5 text-xl text-[#F4D77B] transition-all hover:bg-[#D4AF37]/10 sm:h-11 sm:w-11"
                aria-label="Open navigation menu"
              >
                <FaBars />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE OVERLAY */}
      <div
        onClick={closeMobile}
        className={`fixed inset-0 z-[700] bg-black/70 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* MOBILE DRAWER */}
      <div
        className={`fixed right-0 top-0 z-[800] h-[100dvh] w-full overflow-y-auto bg-[#071e13] shadow-2xl transition-transform duration-500 ease-in-out sm:w-[390px] lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* DRAWER HEADER */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#071e13]/95 p-5 backdrop-blur-xl">
          <Link
            to="/"
            onClick={closeMobile}
            className="flex items-center gap-3"
          >
            <img
              src={safarilinklogo}
              alt="Renlen Tours"
              className="h-11 w-11 rounded-full border-2 border-[#D4AF37] object-cover"
            />

            <div>
              <h2 className="font-bold text-white">Renlen Tours</h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                Safari Adventures
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={closeMobile}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition-all hover:bg-red-500/20 hover:text-red-400"
            aria-label="Close navigation menu"
          >
            <FaTimes />
          </button>
        </div>

        {/* DRAWER CONTENT */}
        <div className="p-5">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Main Navigation
          </p>

          <div className="space-y-2">

            {/* HOME */}
            <Link
              to="/"
              onClick={closeMobile}
              className={`mobile-link ${
                isActive("/") ? "mobile-active" : ""
              }`}
            >
              <FaHome className="text-lg text-[#D4AF37]" />
              <span>{t("home")}</span>
              <FaChevronRight className="ml-auto text-xs opacity-40" />
            </Link>

            {/* ABOUT */}
            <Link
              to="/about"
              onClick={closeMobile}
              className={`mobile-link ${
                isActive("/about") ? "mobile-active" : ""
              }`}
            >
              <FaCompass className="text-lg text-[#D4AF37]" />
              <span>About</span>
              <FaChevronRight className="ml-auto text-xs opacity-40" />
            </Link>

            {/* DESTINATIONS */}
            <div>
              <button
                type="button"
                onClick={() => setMobileDestOpen(!mobileDestOpen)}
                className={`mobile-link ${
                  destinationsActive ? "mobile-active" : ""
                }`}
              >
                <FaMapMarkedAlt className="text-lg text-[#D4AF37]" />
                <span>{t("destinations")}</span>

                <FaChevronDown
                  className={`ml-auto text-xs transition-transform duration-300 ${
                    mobileDestOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* DESTINATION LINKS */}
              <div
                className={`grid transition-all duration-300 ${
                  mobileDestOpen
                    ? "mt-2 grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-1 rounded-xl border border-white/5 bg-[#0d2b1b] p-3">
                    {destinations.map(([name, path]) => (
                      <Link
                        key={path}
                        to={path}
                        onClick={closeMobile}
                        className={`block rounded-lg px-4 py-3 text-sm transition-colors ${
                          isActive(path)
                            ? "bg-[#D4AF37]/10 text-[#F4D77B]"
                            : "text-gray-300 hover:bg-white/5 hover:text-[#F4D77B]"
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          {name}
                          <FaChevronRight className="text-[9px] opacity-40" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* GALLERY, PACKAGES, VEHICLES, CONTACT */}
            {otherNavLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMobile}
                className={`mobile-link ${
                  isActive(item.path) ? "mobile-active" : ""
                }`}
              >
                <span className="text-lg text-[#D4AF37]">
                  {item.icon}
                </span>

                <span>{item.name}</span>

                <FaChevronRight className="ml-auto text-xs opacity-40" />
              </Link>
            ))}
          </div>

          {/* MOBILE BOOKING CARD */}
          <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#123a25] to-[#0b2417] p-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#D4AF37]">
                <FaCompass />
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">
                  Ready for an adventure?
                </h3>

                <p className="text-xs text-gray-400">
                  Let's plan your next safari.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/254717554177"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#D4AF37] py-3 text-sm font-bold text-[#082d19] transition-all hover:bg-[#E8C65A]"
            >
              <FaWhatsapp className="text-lg" />
              Book Your Safari
            </a>
          </div>

          {/* CONTACT INFORMATION */}
          <div className="mt-6 border-t border-white/10 pt-5 text-center">
            <p className="text-xs text-gray-500">
              Renlen Tours & Safaris
            </p>

            <p className="mt-2 text-xs text-[#D4AF37]">
              Kajiado, Kenya
            </p>
          </div>
        </div>
      </div>

      {/* CUSTOM STYLES */}
      <style>{`
        .nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 9px;
          color: #e5e7eb;
          font-size: 12px;
          font-weight: 600;
          border-radius: 10px;
          white-space: nowrap;
          transition: all .3s ease;
        }

        .nav-link:hover {
          color: #F4D77B;
          background: rgba(212,175,55,.08);
        }

        .nav-active {
          color: #F4D77B !important;
          background: rgba(212,175,55,.10);
        }

        .nav-active::after {
          content: "";
          position: absolute;
          bottom: 3px;
          left: 10px;
          right: 10px;
          height: 2px;
          background: #D4AF37;
          border-radius: 10px;
        }

        .mobile-link {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          padding: 14px 16px;
          border-radius: 13px;
          color: #e5e7eb;
          font-size: 14px;
          font-weight: 600;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.06);
          transition: all .25s ease;
          text-align: left;
        }

        .mobile-link:hover {
          background: rgba(212,175,55,.09);
          border-color: rgba(212,175,55,.25);
          color: #F4D77B;
        }

        .mobile-active {
          background: rgba(212,175,55,.12);
          border-color: rgba(212,175,55,.35);
          color: #F4D77B;
        }

        @media (max-width: 380px) {
          .mobile-link {
            padding: 13px;
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
