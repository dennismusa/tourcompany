
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useLanguageSync from "../hooks/useLanguageSync";

// Images
import cruiser2 from "../assets/cruiser2.jpg";
import nakuru from "../assets/nakuru.jpg";
import image16 from "../assets/image16.jpg";
import img5 from "../assets/img5.jpg";
import west from "../assets/west.jpg";
import amboseli from "../assets/amboseli.jpg";
import climbingkenya from "../assets/climbingkenya.jpg";
import climbinglongonot from "../assets/climbinglongonot.jpg";
import climbingkili from "../assets/climbingkili.jpg";
import hellsgate from "../assets/hellsgate.jpg";
import gorilla from "../assets/gorilla.jpg";
import serengeti from "../assets/serengeti.jpg";
import tanzania from "../assets/tanzania.jpg";
import Wilderbeast from "../assets/Wilderbeast.jpg";
import kenya from "../assets/kenya.jpg";
import image17 from "../assets/image17.jpg";
import meru from "../assets/meru.jpg";

function Home() {
  useLanguageSync();

  const { t } = useTranslation();

  const [heroIndex, setHeroIndex] = useState(0);
  const [aboutIndex, setAboutIndex] = useState(0);

  const heroImages = [meru, kenya, amboseli, Wilderbeast];

  const aboutImages = [
    cruiser2,
    image17,
    image16,
    nakuru,
    west,
    amboseli,
  ];

  // Hero slider
  useEffect(() => {
    const interval = setInterval(() => {
      if (!document.hidden) {
        setHeroIndex((current) => (current + 1) % heroImages.length);
      }
    }, 5500);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  // About image slider
  useEffect(() => {
    const interval = setInterval(() => {
      if (!document.hidden) {
        setAboutIndex((current) => (current + 1) % aboutImages.length);
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [aboutImages.length]);

  const featuredDestinations = [
    {
      image: Wilderbeast,
      title: t("migrationTitle"),
      trips: t("migrationTrips"),
      description: t("migrationDesc"),
      tag: t("premium"),
    },
    {
      image: gorilla,
      title: t("gorillaTitle"),
      trips: t("gorillaTrips"),
      description: t("gorillaDesc"),
      tag: t("adventure"),
    },
    {
      image: kenya,
      title: t("kenyaTitle"),
      trips: t("kenyaTrips"),
      description: t("kenyaDesc"),
      tag: t("popular"),
    },
    {
      image: serengeti,
      title: t("serengetiTitle"),
      trips: t("serengetiTrips"),
      description: t("serengetiDesc"),
      tag: t("iconic"),
    },
    {
      image: climbinglongonot,
      title: t("rwenzoriTitle"),
      trips: t("rwenzoriTrips"),
      description: t("rwenzoriDesc"),
      tag: t("hiking"),
    },
    {
      image: tanzania,
      title: t("tanzaniaTitle"),
      trips: t("tanzaniaTrips"),
      description: t("tanzaniaDesc"),
      tag: t("premium"),
    },
  ];

  const destinations = [
    {
      image: Wilderbeast,
      title: t("maasaiMara") || "Maasai Mara",
      icon: "🦁",
      description: t("maasaiMaraDesc"),
    },
    {
      image: amboseli,
      title: t("amboseli"),
      icon: "🐘",
      description: t("amboseliDesc"),
    },
    {
      image: nakuru,
      title: t("lakeNakuru"),
      icon: "🦩",
      description: t("nakuruDesc"),
    },
    {
      image: west,
      title: t("tsavo"),
      icon: "🐆",
      description: t("tsavoDesc"),
    },
    {
      image: serengeti,
      title: t("serengeti"),
      icon: "🌍",
      description: t("serengetiDesc"),
    },
  ];

  const trekkingExperiences = [
    {
      image: climbingkili,
      title: "kilimanjaro",
      description:
        "Experience Africa’s highest peak with breathtaking landscapes, glaciers, and unforgettable sunrise views above the clouds.",
      location: "Tanzania",
      height: "5,895m",
      duration: "5 - 9 Days",
      difficulty: "Challenging",
      season: "June - October",
    },
    {
      image: climbingkenya,
      title: "mountKenya",
      description:
        "Explore Kenya’s legendary mountain with dramatic valleys, alpine scenery, and stunning views from Point Lenana.",
      location: "Kenya",
      height: "5,199m",
      duration: "4 - 6 Days",
      difficulty: "Moderate",
      season: "January - March",
    },
    {
      image: climbinglongonot,
      title: "longonot",
      description:
        "A rewarding day hike through volcanic terrain, crater trails, and panoramic views of the Great Rift Valley.",
      location: "Naivasha, Kenya",
      height: "2,776m",
      duration: "1 Day",
      difficulty: "Easy - Moderate",
      season: "All Year",
    },
    {
      image: hellsgate,
      title: "hellsGate",
      description:
        "Enjoy an outdoor adventure with hiking, cycling, dramatic cliffs, wildlife, and spectacular volcanic landscapes.",
      location: "Kenya",
      height: "2,190m",
      duration: "1 Day",
      difficulty: "Easy",
      season: "All Year",
    },
  ];

  const reasons = [
    {
      icon: "✦",
      title: t("expertGuidesTitle"),
      description: t("expertGuidesDesc"),
    },
    {
      icon: "🚙",
      title: t("luxuryTravelTitle"),
      description: t("luxuryTravelDesc"),
    },
    {
      icon: "🌍",
      title: t("ecoTourismTitle"),
      description: t("ecoTourismDesc"),
    },
    {
      icon: "★",
      title: t("trustedServiceTitle"),
      description: t("trustedServiceDesc"),
    },
  ];

  const reviews = [
    {
      initial: "M",
      name: "Mohamed Mamo",
      source: "Google Reviewer",
      message:
        "Renlen tour's it's the best tour operator now in Kenya which can book you safari on time and deliver excellent service.",
    },
    {
      initial: "S",
      name: "Steve Ndilai",
      source: "Client",
      message:
        "Excellent👌. You better try their services, very professional and reliable tour operator.",
    },
    {
      initial: "J",
      name: "Jeff Ndilai",
      source: "Local Guide",
      message:
        "Good service and reliable communication. Highly recommended for safari bookings.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#F8F8F4] text-[#17251D]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      
<section
  id="home"
  className="relative isolate h-[68vh] min-h-[480px] max-h-[600px] overflow-hidden bg-[#06170E]"
>
  {/* BACKGROUND IMAGE SLIDER */}
  {heroImages.map((image, index) => (
    <div
      key={index}
      className={`absolute inset-0 transition-all duration-[2000ms] ease-in-out ${
        heroIndex === index
          ? "scale-100 opacity-100"
          : "scale-105 opacity-0"
      }`}
    >
      <img
        src={image}
        alt="African safari landscape"
        className="h-full w-full object-cover"
      />
    </div>
  ))}

  {/* CINEMATIC OVERLAYS */}
  <div className="absolute inset-0 bg-black/25" />
  <div className="absolute inset-0 bg-gradient-to-r from-[#04170D]/95 via-[#061B10]/75 to-[#061B10]/15" />
  <div className="absolute inset-0 bg-gradient-to-t from-[#04150C] via-transparent to-black/25" />

  {/* DECORATIVE LIGHT EFFECTS */}
  <div className="absolute -left-40 top-1/4 h-[350px] w-[350px] rounded-full bg-emerald-500/10 blur-[110px]" />
  <div className="absolute -bottom-40 right-0 h-[350px] w-[350px] rounded-full bg-[#D4AF37]/10 blur-[110px]" />

  {/* HERO CONTENT */}
  <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-6 py-12 lg:px-10">
    <div className="max-w-3xl">

      {/* BRAND LABEL */}
      <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-black/30 px-4 py-2 shadow-lg backdrop-blur-xl">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4AF37]" />
        </span>

        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#F4D77B] sm:text-[10px]">
          Renlen Tours & Safaris
        </span>

        <span className="h-3 w-px bg-white/20" />

        <span className="text-[9px] uppercase tracking-widest text-white/70">
          Kenya
        </span>
      </div>

      {/* MAIN HEADING */}
      <h1 className="max-w-3xl text-2xl font-bold leading-[1.2] tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
        {t("heroTitle")}
      </h1>

      {/* GOLD ACCENT */}
      <div className="mt-5 flex items-center gap-3">
        <span className="h-[3px] w-12 rounded-full bg-[#D4AF37]" />
        <span className="h-[3px] w-4 rounded-full bg-[#D4AF37]/40" />
        <span className="h-[3px] w-2 rounded-full bg-[#D4AF37]/20" />
      </div>

      {/* DESCRIPTION */}
      <p className="mt-5 max-w-xl text-xs leading-6 text-white/80 sm:text-sm md:text-base">
        {t("heroDesc")}
      </p>

      
      {/* EXPERIENCE DETAILS */}
      <div className="mt-8 grid max-w-xl grid-cols-2 gap-5 border-t border-white/20 pt-5 sm:flex sm:items-center sm:gap-8">
        <div>
          <p className="mb-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] sm:text-[9px]">
            {t("destinationLabel") || "Destinations"}
          </p>
          <p className="text-[11px] font-semibold text-white sm:text-xs">
            Kenya & East Africa
          </p>
        </div>

        <div className="hidden h-8 w-px bg-white/20 sm:block" />

        <div>
          <p className="mb-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] sm:text-[9px]">
            {t("experienceLabel") || "Experience"}
          </p>
          <p className="text-[11px] font-semibold text-white sm:text-xs">
            {t("tailoredSafaris")}
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* SLIDER CONTROLS */}
  <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 sm:right-10">
    <span className="font-mono text-[10px] tracking-widest text-white/70">
      0{heroIndex + 1}
      <span className="mx-2 text-[#D4AF37]">/</span>
      0{heroImages.length}
    </span>

    <div className="flex items-center gap-2">
      {heroImages.map((_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Show hero image ${index + 1}`}
          aria-pressed={heroIndex === index}
          onClick={() => setHeroIndex(index)}
          className={`h-1.5 rounded-full transition-all duration-500 ${
            heroIndex === index
              ? "w-9 bg-[#D4AF37]"
              : "w-4 bg-white/40 hover:bg-white"
          }`}
        />
      ))}
    </div>
  </div>

  {/* BOTTOM LEFT LABEL */}
  <div className="absolute bottom-6 left-6 z-20 hidden items-center gap-3 md:flex lg:left-10">
    <span className="h-px w-8 bg-[#D4AF37]" />
    <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-white/65">
      Discover the beauty of Africa
    </span>
  </div>

  {/* BOTTOM DECORATIVE EDGE */}
  <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-70" />
</section>


      {/* =====================================================
          ABOUT / EXPERIENCE
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#F8F8F4] py-24 md:py-32">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-900/5 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">

          {/* Image composition */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative overflow-hidden rounded-[28px]">
              <img
                src={aboutImages[aboutIndex]}
                alt={t("aboutTitle")}
                className="h-[420px] w-full object-cover transition duration-1000 md:h-[570px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
            </div>

            <div className="absolute -bottom-8 -right-3 hidden h-56 w-44 overflow-hidden rounded-2xl border-[7px] border-[#F8F8F4] shadow-2xl sm:block md:-right-8 md:h-64 md:w-52">
              <img
                src={img5}
                alt="Safari experience"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute left-5 top-5 rounded-2xl border border-white/30 bg-white/90 px-6 py-5 shadow-xl backdrop-blur-md sm:left-8 sm:top-8">
              <p className="text-4xl font-bold text-[#0D4825]">10+</p>
              <p className="mt-1 text-xs font-medium text-gray-600">
                {t("yearsExperience")}
              </p>
            </div>

            <div className="absolute bottom-5 left-5 flex gap-2 sm:bottom-8 sm:left-8">
              {aboutImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show about image ${index + 1}`}
                  onClick={() => setAboutIndex(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    aboutIndex === index
                      ? "w-8 bg-[#D4AF37]"
                      : "w-4 bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* About content */}
          <div className="pt-5 lg:pt-0">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#A9872C]">
              {t("aboutLabel")}
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#102D1D] sm:text-5xl">
              {t("aboutHeading1")}
              <span className="mt-1 block text-[#A9872C]">
                {t("aboutHeading2")}
              </span>
            </h2>

            <div className="mt-7 h-[3px] w-16 bg-[#D4AF37]" />

            <p className="mt-7 text-base leading-8 text-gray-600">
              {t("aboutDescription")}
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              {t("aboutDescription2")}
            </p>

            <div className="mt-10 space-y-7">
              {[
                {
                  icon: "🚙",
                  title: t("luxuryVehicles"),
                  description: t("luxuryVehiclesDesc"),
                },
                {
                  icon: "🦁",
                  title: t("professionalGuides"),
                  description: t("professionalGuidesDesc"),
                },
                {
                  icon: "🌍",
                  title: t("eastAfricaAdventure"),
                  description: t("eastAfricaAdventureDesc"),
                },
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-white text-xl shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#183B27]">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/"
              className="mt-10 inline-flex items-center gap-3 border-b border-[#A9872C] pb-2 text-sm font-bold text-[#183B27] transition hover:gap-5 hover:text-[#A9872C]"
            >
              {t("learnMore") || "Discover More About Us"}
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURED DESTINATIONS
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#08140D] py-24 text-white md:py-32">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
                {t("unveilingTitle")}
              </span>

              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                {t("exploreAfrica")}
                <span className="block text-[#D4AF37]">
                  {t("iconicDestinations")}
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-white/60">
              {t("scrollDescription")}
            </p>
          </div>

          {/* Destination cards */}
          <div className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8">
            {featuredDestinations.map((item, index) => (
              <article
                key={index}
                className="group relative min-w-[280px] snap-start overflow-hidden rounded-[24px] border border-white/10 bg-white/5 sm:min-w-[340px] md:min-w-[390px]"
              >
                <div className="relative h-[440px] overflow-hidden sm:h-[490px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-[#D4AF37]/40 bg-black/40 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#E8D59B] backdrop-blur-md">
                    {item.tag}
                  </span>

                  <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                      {item.trips}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-white/70">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
                      <span className="text-xs text-white/50">
                        {t("swipeMore")}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/60 text-[#D4AF37] transition duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#102315]">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              to="/packages"
              className="rounded-full border border-[#D4AF37]/60 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E8D59B] transition hover:bg-[#D4AF37] hover:text-[#102315]"
            >
              {t("viewAllPackages") || "View All Safari Packages"}
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          DESTINATIONS
      ===================================================== */}
      <section className="relative bg-[#F5F5EF] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#A9872C]">
              {t("exploreEastAfrica") || "Explore East Africa"}
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-[#102D1D] sm:text-5xl">
              {t("destinationsTitlePart1") || "Destinations Crafted for"}{" "}
              <span className="text-[#A9872C]">
                {t("destinationsTitleHighlight") || "Unforgettable Adventure"}
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
              {t("destinationsDesc")}
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((place, index) => (
              <article
                key={index}
                className="group overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-[250px] overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-1000 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <span className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/30 text-xl backdrop-blur-md">
                    {place.icon}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-[#173B27] transition group-hover:text-[#A9872C]">
                    {place.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {place.description}
                  </p>

                  <div className="mt-6 h-px w-full bg-gray-100" />

                  <Link
                    to="/packages"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A9872C] transition group-hover:gap-4"
                  >
                    {t("exploreMore") || "Explore"}
                    <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Brand value strip */}
          <div className="mt-20 overflow-hidden rounded-[26px] bg-[#102D1D] px-7 py-12 text-white shadow-xl md:px-12">
            <div className="grid gap-10 text-center md:grid-cols-3 md:gap-6">
              <div>
                <p className="text-2xl font-bold text-[#D4AF37]">
                  {t("tailoredSafaris")}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/60">
                  {t("tailoredSafarisDesc")}
                </p>
              </div>

              <div className="border-white/15 md:border-x">
                <p className="text-2xl font-bold text-[#D4AF37]">
                  {t("kenyaTanzania")}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/60">
                  {t("kenyaTanzaniaDesc")}
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-[#D4AF37]">
                  {t("expertGuides")}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/60">
                  {t("expertGuidesDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TREKKING & CLIMBING
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#08140D] py-24 text-white md:py-32">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#D4AF37]">
                {t("adventure") || "Outdoor Adventures"}
              </span>

              <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
                {t("trekTitle") || "Trek & Climb East Africa"}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-white/60">
              {t("trekDesc")}
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {trekkingExperiences.map((item, index) => (
              <article
                key={index}
                className="group overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.04] transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50 hover:bg-white/[0.07]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={t(item.title)}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-1000 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <h3 className="absolute bottom-5 left-5 text-xl font-bold text-white">
                    {t(item.title)}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="min-h-[105px] text-sm leading-7 text-white/60">
                    {item.description}
                  </p>

                  <div className="my-5 h-px bg-white/10" />

                  <div className="space-y-4 text-xs">
                    {[
                      ["Location", item.location],
                      ["Height", item.height],
                      ["Duration", item.duration],
                      ["Difficulty", item.difficulty],
                      ["Best Time", item.season],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-start justify-between gap-3"
                      >
                        <span className="text-white/45">{label}</span>
                        <span className="text-right font-semibold text-white/85">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold uppercase tracking-widest text-[#D4AF37] transition hover:text-white"
                  >
                    {t("enquireNow") || "Enquire Now"}
                    <span className="text-lg">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#102D1D] py-24 text-white md:py-28">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[130px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#D4AF37]">
              {t("whyChooseUs")}
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              {t("whyTitlePart1")}{" "}
              <span className="text-[#D4AF37]">
                {t("whyTitleHighlight")}
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-white/65 sm:text-base">
              {t("whyDescription")}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <article
                key={index}
                className="group rounded-[22px] border border-white/10 bg-white/[0.04] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50 hover:bg-white/[0.08]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-2xl text-[#D4AF37] transition group-hover:bg-[#D4AF37] group-hover:text-[#102D1D]">
                  {reason.icon}
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {reason.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CLIENT REVIEWS
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#F8F8F4] py-24 md:py-32">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#A9872C]">
              Reviews
            </span>

            <h2 className="mt-5 text-4xl font-bold text-[#102D1D] sm:text-5xl">
              What Our Clients Say
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600 sm:text-base">
              Real feedback from travelers who experienced our safaris and tours.
            </p>

            <div className="mt-7 inline-flex items-center gap-4 rounded-full border border-[#D4AF37]/30 bg-white px-6 py-3 shadow-sm">
              <span className="text-xl tracking-widest text-[#D4AF37]">
                ★★★★★
              </span>
              <span className="text-sm font-bold text-[#183B27]">
                4.8 Average Rating
              </span>
            </div>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {reviews.map((review, index) => (
              <article
                key={index}
                className="flex flex-col rounded-[22px] border border-gray-100 bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl tracking-widest text-[#D4AF37]">
                    ★★★★★
                  </span>
                  <span className="text-4xl font-serif text-[#D4AF37]/40">
                    “
                  </span>
                </div>

                <p className="mt-5 flex-1 text-sm italic leading-8 text-gray-600">
                  {review.message}
                </p>

                <div className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#102D1D] text-lg font-bold text-[#D4AF37]">
                    {review.initial}
                  </div>

                  <div>
                    <h3 className="font-bold text-[#183B27]">
                      {review.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {review.source}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJj5Qk8H7FLxgR_6uAYZFoTn4"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#102D1D] px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#1B4B30]"
            >
              Write a Review
            </a>

            <a
              href="https://search.google.com/local/reviews?placeid=ChIJj5Qk8H7FLxgR_6uAYZFoTn4"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#102D1D]/30 px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-[#102D1D] transition hover:border-[#102D1D] hover:bg-[#102D1D] hover:text-white"
            >
              View All Reviews
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          BOOKING CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#0B1D12] py-20 text-white md:py-24">
        <div className="absolute inset-0 opacity-20">
          <img
            src={amboseli}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-[#07140D]/85" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-6 text-center md:flex-row md:text-left lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#D4AF37]">
              Renlen Tours & Safaris
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              {t("readyForAdventure") || "Your African Adventure Starts Here"}
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/65">
              {t("bookingDescription") ||
                "Let us help you plan a memorable safari experience across East Africa."}
            </p>
          </div>

          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Link
              to="/contact"
              className="rounded-full bg-[#D4AF37] px-8 py-4 text-center text-sm font-bold text-[#102D1D] transition hover:-translate-y-1 hover:bg-[#E8C65C]"
            >
              {t("bookNow") || "Book Your Safari"}
            </Link>

            <a
              href="https://wa.me/+254717554177"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/40 px-8 py-4 text-center text-sm font-semibold text-white transition hover:border-[#D4AF37] hover:bg-white/10"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="relative overflow-hidden bg-[#050D08] pb-8 pt-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold tracking-wide text-[#D4AF37]">
              {t("footerBrand")}
            </h2>

            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/40">
              {t("footerDeveloper")}
            </p>

            <p className="mt-6 text-sm leading-8 text-white/55">
              {t("footerDescription")}
            </p>

            <a
              href="https://dennismusa.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-xs font-semibold text-[#D4AF37] transition hover:text-white"
            >
              {t("footerPortfolio")} →
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
              {t("quickLinks")}
            </h3>

            <ul className="mt-7 space-y-4 text-sm text-white/55">
              <li>
                <Link to="/" className="transition hover:text-[#D4AF37]">
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="transition hover:text-[#D4AF37]">
                  {t("fleet")}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-[#D4AF37]">
                  {t("gallery")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#D4AF37]">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
              {t("services")}
            </h3>

            <ul className="mt-7 space-y-4 text-sm text-white/55">
              <li>{t("service1")}</li>
              <li>{t("service2")}</li>
              <li>{t("service3")}</li>
              <li>{t("service4")}</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">
              {t("contactInfo")}
            </h3>

            <ul className="mt-7 space-y-4 text-sm leading-7 text-white/55">
              <li>{t("location")}</li>
              <li>{t("phone")}</li>
              <li>{t("email")}</li>
            </ul>

            <a
              href="https://wa.me/+254717554177"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-bold text-[#102D1D] transition hover:bg-[#E8C65C]"
            >
              {t("whatsappBooking")}
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 px-6 pt-7 text-center lg:px-10">
          <p className="text-xs leading-6 text-white/40">
            {t("footerBottom")}
          </p>
        </div>
      </footer>
    </main>
  );
}

export default Home;
