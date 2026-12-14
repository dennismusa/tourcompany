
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
    { name: t("gallery"), path: "/gallery", icon: <FaImages /> },
    { name: "Packages", path: "/packages", icon: <FaSuitcase /> },
    { name: t("vehicles"), path: "/vehicles", icon: <FaCar /> },
    { name: t("contact"), path: "/contact", icon: <FaEnvelope /> },
  ];

  const current =
    languages.find((x) => x.code === i18n.language?.split("-")[0]) ||
    languages[0];

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;

      setProgress(Math.min(100, Math.max(0, percentage)));
      setScrolled(window.scrollY > 35);
    };

    const handleOutsideClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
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

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
    setMobileDestOpen(false);
    setDestOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  // Prevent page scrolling when mobile menu is open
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
    return location.pathname === path ||
      location.pathname.startsWith(`${path}/`);
  };

  const destinationsActive = destinations.some(
    ([, path]) => isActive(path)
  );

  return (
    <>
      {/* ================= SCROLL PROGRESS ================= */}

      <div className="fixed top-0 left-0 w-full h-[3px] z-[1000] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F4D77B] to-[#D4AF37] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ================= NAVBAR ================= */}

      <nav
        className={`fixed top-0 left-0 w-full z-[500] transition-all duration-500 ${
          scrolled
            ? "bg-[#071e13]/95 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] border-b border-[#D4AF37]/20"
            : "bg-[#071e13]/75 backdrop-blur-md border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="h-[82px] flex items-center justify-between">

            {/* LOGO */}

            <Link
              to="/"
              className="flex items-center gap-3 group shrink-0"
            >
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-[#D4AF37]/20 blur-md group-hover:bg-[#D4AF37]/40 transition-all" />

                <img
                  src={safarilinklogo}
                  alt="Renlen Tours and Safaris"
                  className="relative w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37] shadow-lg"
                />
              </div>

              <div className="leading-tight">
                <h2 className="text-white text-lg font-bold tracking-wide group-hover:text-[#F4D77B] transition-colors">
                  Renlen Tours
                </h2>

                <p className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.22em] uppercase mt-1">
                  Safari Adventures
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}

            <div className="hidden lg:flex items-center gap-1">

              <Link
                to="/"
                className={`nav-link ${isActive("/") ? "nav-active" : ""}`}
              >
                {t("home")}
              </Link>

              {/* DESTINATIONS DROPDOWN */}

              <div
                className="relative"
                ref={desktopDestRef}
                onMouseEnter={() => setDestOpen(true)}
                onMouseLeave={() => setDestOpen(false)}
              >
                <button
                  onClick={() => setDestOpen(!destOpen)}
                  className={`nav-link flex items-center gap-2 ${
                    destinationsActive || destOpen ? "nav-active" : ""
                  }`}
                  aria-expanded={destOpen}
                >
                  {t("destinations")}
                  <FaChevronDown
                    className={`text-[10px] transition-transform duration-300 ${
                      destOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute top-full left-0 pt-5 w-[480px] transition-all duration-300 ${
                    destOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible translate-y-3 pointer-events-none"
                  }`}
                >
                  <div className="bg-[#0b2417] border border-[#D4AF37]/20 rounded-2xl shadow-2xl overflow-hidden">

                    <div className="p-5 border-b border-white/10 bg-gradient-to-r from-[#123a25] to-[#0b2417]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                          <FaCompass />
                        </div>

                        <div>
                          <h3 className="text-white font-bold">
                            Explore Kenya
                          </h3>
                          <p className="text-gray-400 text-xs mt-1">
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
                          className={`flex items-center justify-between gap-2 px-3 py-3 rounded-lg text-xs transition-all duration-200 ${
                            isActive(path)
                              ? "bg-[#D4AF37]/15 text-[#F4D77B]"
                              : "text-gray-300 hover:bg-white/5 hover:text-[#F4D77B]"
                          }`}
                        >
                          <span>{name}</span>
                          <FaChevronRight className="text-[9px] opacity-50 shrink-0" />
                        </Link>
                      ))}
                    </div>

                    <div className="px-5 py-3 border-t border-white/10">
                      <p className="text-[#D4AF37] text-[10px] tracking-[0.15em] uppercase font-semibold">
                        Experience the beauty of Africa
                      </p>
                    </div>

                  </div>
                </div>
              </div>

              {/* OTHER LINKS */}

              {navLinks.slice(1).map((item) => (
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

              {/* LANGUAGE SELECTOR */}

              <div className="relative ml-2" ref={langRef}>
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-white/10 text-gray-200 hover:border-[#D4AF37]/50 hover:text-[#F4D77B] transition-all text-sm"
                  aria-expanded={langOpen}
                >
                  <FaGlobe className="text-[#D4AF37]" />
                  <span>{current.flag}</span>
                  <span>{current.code.toUpperCase()}</span>
                  <FaChevronDown className="text-[9px]" />
                </button>

                <div
                  className={`absolute right-0 top-full mt-3 w-44 bg-[#0b2417] border border-[#D4AF37]/20 rounded-xl shadow-2xl overflow-hidden transition-all duration-200 ${
                    langOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible translate-y-2 pointer-events-none"
                  }`}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-colors ${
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
                className="ml-3 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D4AF37] hover:bg-[#E8C65A] text-[#082d19] font-bold text-sm shadow-lg shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                <FaWhatsapp className="text-lg" />
                {t("book")}
              </a>

            </div>

            {/* TABLET / MOBILE CONTROLS */}

            <div className="lg:hidden flex items-center gap-3">

              {/* MOBILE LANGUAGE */}

              <div className="relative" ref={langRef}>
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-white text-xs"
                >
                  <span>{current.flag}</span>
                  <span>{current.code.toUpperCase()}</span>
                </button>

                {langOpen && (
                  <div className="absolute right-0 top-full mt-3 w-40 bg-[#0b2417] border border-[#D4AF37]/20 rounded-xl shadow-2xl overflow-hidden z-[600]">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-200 hover:bg-white/5"
                      >
                        {lang.flag} {lang.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* MENU BUTTON */}

              <button
                onClick={() => setMenuOpen(true)}
                className="w-11 h-11 rounded-xl border border-[#D4AF37]/30 bg-white/5 text-[#F4D77B] flex items-center justify-center text-xl hover:bg-[#D4AF37]/10 transition-all"
                aria-label="Open navigation menu"
              >
                <FaBars />
              </button>

            </div>

          </div>
        </div>
      </nav>

      {/* ================= MOBILE OVERLAY ================= */}

      <div
        onClick={closeMobile}
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[700] lg:hidden transition-all duration-300 ${
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* ================= MOBILE DRAWER ================= */}

      <div
        className={`fixed top-0 right-0 h-[100dvh] w-full sm:w-[390px] bg-[#071e13] z-[800] lg:hidden shadow-2xl transition-transform duration-500 ease-in-out overflow-y-auto ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* Drawer header */}

        <div className="sticky top-0 z-20 flex items-center justify-between p-5 bg-[#071e13]/95 backdrop-blur-xl border-b border-white/10">

          <Link
            to="/"
            onClick={closeMobile}
            className="flex items-center gap-3"
          >
            <img
              src={safarilinklogo}
              alt="Renlen Tours"
              className="w-11 h-11 rounded-full border-2 border-[#D4AF37] object-cover"
            />

            <div>
              <h2 className="text-white font-bold">Renlen Tours</h2>
              <p className="text-[#D4AF37] text-[10px] tracking-[0.2em] uppercase">
                Safari Adventures
              </p>
            </div>
          </Link>

          <button
            onClick={closeMobile}
            className="w-11 h-11 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center text-xl hover:bg-red-500/20 hover:text-red-400 transition-all"
            aria-label="Close navigation menu"
          >
            <FaTimes />
          </button>

        </div>

        {/* Drawer content */}

        <div className="p-5">

          <p className="text-[#D4AF37] text-[10px] tracking-[0.2em] uppercase font-bold mb-4">
            Main Navigation
          </p>

          <div className="space-y-2">

            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMobile}
                className={`mobile-link ${
                  isActive(item.path) ? "mobile-active" : ""
                }`}
              >
                <span className="text-[#D4AF37] text-lg">
                  {item.icon}
                </span>
                <span>{item.name}</span>
                <FaChevronRight className="ml-auto text-xs opacity-40" />
              </Link>
            ))}

          </div>

          {/* Mobile destinations */}

          <div className="mt-7">

            <button
              onClick={() => setMobileDestOpen(!mobileDestOpen)}
              className={`w-full mobile-link ${
                destinationsActive ? "mobile-active" : ""
              }`}
            >
              <FaMapMarkedAlt className="text-[#D4AF37] text-lg" />
              <span>{t("destinations")}</span>

              <FaChevronDown
                className={`ml-auto text-xs transition-transform duration-300 ${
                  mobileDestOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ${
                mobileDestOpen
                  ? "grid-rows-[1fr] opacity-100 mt-2"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="bg-[#0d2b1b] border border-white/5 rounded-xl p-3 space-y-1">
                  {destinations.map(([name, path]) => (
                    <Link
                      key={path}
                      to={path}
                      onClick={closeMobile}
                      className={`block px-4 py-3 rounded-lg text-sm transition-colors ${
                        isActive(path)
                          ? "text-[#F4D77B] bg-[#D4AF37]/10"
                          : "text-gray-300 hover:text-[#F4D77B] hover:bg-white/5"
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

          {/* Mobile booking card */}

          <div className="mt-8 p-5 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#123a25] to-[#0b2417]">

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center">
                <FaCompass />
              </div>

              <div>
                <h3 className="text-white font-bold text-sm">
                  Ready for an adventure?
                </h3>
                <p className="text-gray-400 text-xs">
                  Let's plan your next safari.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/254717554177"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="flex items-center justify-center gap-3 w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E8C65A] text-[#082d19] font-bold text-sm transition-all"
            >
              <FaWhatsapp className="text-lg" />
              Book Your Safari
            </a>

          </div>

          {/* Contact */}

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <p className="text-gray-500 text-xs">
              Renlen Tours & Safaris
            </p>
            <p className="text-[#D4AF37] text-xs mt-2">
              Kajiado, Kenya
            </p>
          </div>

        </div>
      </div>

      {/* ================= CUSTOM STYLES ================= */}

      <style>{`
        .nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 11px 12px;
          color: #e5e7eb;
          font-size: 13px;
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
          left: 12px;
          right: 12px;
          height: 2px;
          background: #D4AF37;
          border-radius: 10px;
        }

        .mobile-link {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          padding: 15px 16px;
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
