
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import image5 from "../assets/image5.jpg";
import image6 from "../assets/image6.jpg";
import image7 from "../assets/image7.jpg";
import image0 from "../assets/image0.jpg";
import cruiser1 from "../assets/cruiser1.jpg";
import cruiser2 from "../assets/cruiser2.jpg";
import safarivan from "../assets/safarivan.jpg";

function FleetShowcase() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  const fleet = [
    {
      id: 1,
      name: "Toyota Land Cruiser",
      image: cruiser1,
      gallery: [cruiser1, image5, image6],
      seats: "7 Seats",
      type: "4x4 Safari Jeep",
      price: "270",
      categories: ["4x4", "luxury"],
      rating: "4.9",
      transmission: "Automatic",
      fuel: "Diesel",
      location: "Amboseli & Tsavo",
      description:
        "Experience Kenya's wilderness in a powerful 4x4 Land Cruiser, designed for rugged terrain, wildlife photography and comfortable long-distance game drives.",
      features: [
        "Pop-up Roof",
        "Charging Ports",
        "Cool Box",
        "Professional Guide",
      ],
    },
    {
      id: 2,
      name: "Safari Tour Van",
      image: safarivan,
      gallery: [safarivan, image6, image7],
      seats: "9 Seats",
      type: "Tour Van",
      price: "210",
      categories: ["group"],
      rating: "4.7",
      transmission: "Manual",
      fuel: "Diesel",
      location: "Nairobi & Amboseli",
      description:
        "A comfortable and practical safari van ideal for families, small groups and travellers exploring Kenya's beautiful wildlife destinations.",
      features: [
        "Large Windows",
        "Air Conditioning",
        "Roof Hatch",
        "Group Friendly",
      ],
    },
    {
      id: 3,
      name: "Extended Safari Van",
      image: cruiser2,
      gallery: [cruiser2, image5, image7],
      seats: "10 Seats",
      type: "Group Tour Vehicle",
      price: "270",
      categories: ["group"],
      rating: "4.6",
      transmission: "Manual",
      fuel: "Diesel",
      location: "Group Safari Tours",
      description:
        "A spacious group safari vehicle suitable for tour groups, families, school trips and organised journeys across Kenya.",
      features: [
        "Extra Luggage Space",
        "Comfort Seats",
        "Safari Roof",
        "Group Packages",
      ],
    },
  ];

  const categories = [
    { label: "All Vehicles", value: "all" },
    { label: "4x4 Safari", value: "4x4" },
    { label: "Luxury", value: "luxury" },
    { label: "Group Tours", value: "group" },
  ];

  const filteredFleet = fleet.filter((vehicle) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      vehicle.name,
      vehicle.type,
      vehicle.location,
      vehicle.description,
      ...vehicle.features,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchText);

    const matchesFilter =
      filter === "all" || vehicle.categories.includes(filter);

    return matchesSearch && matchesFilter;
  });

  const getWhatsAppLink = (vehicle) => {
    const message = `Hello Renlen Tours & Safaris, I am interested in booking the ${vehicle.name} (${vehicle.type}) at $${vehicle.price} per day. Kindly share availability and booking details.`;

    return `https://wa.me/254717554177?text=${encodeURIComponent(message)}`;
  };

  const openVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
    setSelectedImage(0);
  };

  const closeVehicle = () => {
    setSelectedVehicle(null);
    setSelectedImage(0);
  };

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedVehicle) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeVehicle();

      if (event.key === "ArrowRight") {
        setSelectedImage((current) =>
          (current + 1) % selectedVehicle.gallery.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) =>
          (current - 1 + selectedVehicle.gallery.length) %
          selectedVehicle.gallery.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedVehicle]);

  return (
    <main className="overflow-hidden bg-[#F7F7F2] text-[#17251D]">

      {/* ==================================================
          HERO
      ================================================== */}
      <section className="relative h-[65vh] min-h-[480px] overflow-hidden isolate bg-[#082d19]">

        <img
          src={image0}
          alt="Renlen Tours safari vehicle collection"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06170E]/95 via-[#06170E]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06140C] via-transparent to-transparent" />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[130px]" />
        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[130px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 lg:px-10">

          <div className="max-w-3xl">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-black/30 px-5 py-3 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#E8D59B] sm:text-xs">
                Renlen Tours & Safaris
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              The Right Vehicle.
              <span className="block text-[#D4AF37]">
                The Perfect Safari.
              </span>
            </h1>

            <div className="mt-7 h-[3px] w-20 bg-[#D4AF37]" />

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Discover our collection of safari-ready vehicles, from capable
              4x4 Land Cruisers to spacious tour vans. Travel across Kenya
              with comfort, confidence and flexibility.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <a
                href="https://wa.me/254717554177"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D4AF37] px-8 py-4 text-sm font-bold text-[#102D1D] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#E8C65C]"
              >
                Book a Vehicle
                <span className="text-lg">→</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#D4AF37] hover:bg-white/10"
              >
                Contact Our Team
              </Link>

            </div>

            <div className="mt-14 flex flex-wrap gap-8 border-t border-white/20 pt-7">

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Fleet
                </p>
                <p className="mt-2 font-semibold text-white">
                  Safari Jeeps & Vans
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Location
                </p>
                <p className="mt-2 font-semibold text-white">
                  Kenya
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Reservations
                </p>
                <p className="mt-2 font-semibold text-white">
                  Direct Booking
                </p>
              </div>

            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-[10px] uppercase tracking-[0.3em] text-white/50 md:block">
          Explore Our Fleet
        </div>
      </section>

      {/* ==================================================
          SEARCH & FILTER
      ================================================== */}
      <section className="relative z-20 border-b border-gray-200 bg-white px-6 py-9 shadow-sm lg:px-10">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A9872C]">
              Find Your Ride
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#102D1D]">
              Explore the Fleet
            </h2>
          </div>

          <div className="flex w-full flex-col gap-4 lg:w-auto lg:flex-row lg:items-center">

            <div className="relative w-full lg:w-[340px]">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
                ⌕
              </span>

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search vehicles, features or locations..."
                aria-label="Search safari vehicles"
                className="w-full rounded-full border border-gray-200 bg-[#F8F8F4] py-4 pl-12 pr-5 text-sm outline-none transition focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setFilter(category.value)}
                  className={`rounded-full px-5 py-3 text-xs font-bold transition duration-300 ${
                    filter === category.value
                      ? "bg-[#102D1D] text-[#D4AF37] shadow-lg"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-[#D4AF37] hover:text-[#102D1D]"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ==================================================
          FLEET COLLECTION
      ================================================== */}
      <section className="bg-[#F7F7F2] px-6 py-24 lg:px-10">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#A9872C]">
                Our Safari Collection
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight text-[#102D1D] sm:text-5xl">
                Vehicles for Every
                <span className="block text-[#A9872C]">
                  African Adventure
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-gray-600">
              Choose a vehicle that suits your journey, group size and safari
              experience.
            </p>
          </div>

          <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-5">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-[#102D1D]">
                {filteredFleet.length}
              </span>{" "}
              {filteredFleet.length === 1 ? "vehicle" : "vehicles"}
            </p>

            {(search || filter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
                className="text-xs font-bold text-[#A9872C] hover:text-[#102D1D]"
              >
                Clear Filters ×
              </button>
            )}
          </div>

          {filteredFleet.length === 0 ? (
            <div className="rounded-3xl border border-gray-200 bg-white px-6 py-20 text-center">
              <div className="text-5xl">🚙</div>
              <h3 className="mt-5 text-2xl font-bold text-[#102D1D]">
                No Vehicles Found
              </h3>
              <p className="mt-3 text-sm text-gray-500">
                Try another search term or select a different category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
                className="mt-7 rounded-full bg-[#102D1D] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#1B4B30]"
              >
                View All Vehicles
              </button>
            </div>
          ) : (

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

              {filteredFleet.map((vehicle) => (
                <article
                  key={vehicle.id}
                  className="group overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >

                  {/* Vehicle image */}
                  <div className="relative h-[290px] overflow-hidden">

                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                    <div className="absolute left-5 top-5 rounded-full border border-[#D4AF37]/40 bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#E8D59B] backdrop-blur-md">
                      {vehicle.type}
                    </div>

                    <div className="absolute right-5 top-5 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-[#102D1D] shadow">
                      ★ {vehicle.rating}
                    </div>

                    <div className="absolute bottom-5 left-6 right-6">
                      <h3 className="text-2xl font-bold text-white">
                        {vehicle.name}
                      </h3>

                      <p className="mt-2 text-xs text-white/70">
                        📍 {vehicle.location}
                      </p>
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="p-6">

                    <div className="grid grid-cols-2 gap-3">

                      <div className="rounded-xl bg-[#F5F6F1] p-4">
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">
                          Capacity
                        </p>
                        <p className="mt-2 font-bold text-[#102D1D]">
                          {vehicle.seats}
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#F5F6F1] p-4">
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">
                          Transmission
                        </p>
                        <p className="mt-2 font-bold text-[#102D1D]">
                          {vehicle.transmission}
                        </p>
                      </div>

                    </div>

                    <p className="mt-6 min-h-[84px] text-sm leading-7 text-gray-600">
                      {vehicle.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {vehicle.features.map((feature) => (
                        <span
                          key={feature}
                          className="rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3 py-2 text-[10px] font-medium text-[#81651E]"
                        >
                          ✓ {feature}
                        </span>
                      ))}
                    </div>

                    <div className="my-6 border-t border-gray-100" />

                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-500">
                          Starting from
                        </p>
                        <p className="mt-1 text-3xl font-bold text-[#102D1D]">
                          ${vehicle.price}
                          <span className="ml-1 text-xs font-medium text-gray-500">
                            / day
                          </span>
                        </p>
                      </div>

                      <span className="rounded-full bg-[#102D1D]/5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#102D1D]">
                        {vehicle.categories[0]}
                      </span>
                    </div>

                    <div className="mt-7 grid grid-cols-2 gap-3">

                      <button
                        type="button"
                        onClick={() => openVehicle(vehicle)}
                        className="rounded-full border border-[#102D1D] px-4 py-3 text-xs font-bold text-[#102D1D] transition hover:bg-[#102D1D] hover:text-white"
                      >
                        View Details
                      </button>

                      <a
                        href={getWhatsAppLink(vehicle)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[#D4AF37] px-3 py-3 text-center text-xs font-bold text-[#102D1D] transition hover:bg-[#E8C65C]"
                      >
                        Book Vehicle →
                      </a>

                    </div>
                  </div>
                </article>
              ))}

            </div>
          )}
        </div>
      </section>

      {/* ==================================================
          VEHICLE COMPARISON
      ================================================== */}
      <section className="bg-white px-6 py-24 lg:px-10">

        <div className="mx-auto max-w-6xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#A9872C]">
              Choose With Confidence
            </p>

            <h2 className="mt-5 text-4xl font-bold text-[#102D1D] sm:text-5xl">
              Compare Our Fleet
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Find the right vehicle for your group, destination and safari
              experience.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[22px] border border-gray-200 shadow-sm">
            <table className="w-full min-w-[650px] border-collapse text-left">

              <thead className="bg-[#102D1D] text-white">
                <tr>
                  <th className="p-6 text-sm font-semibold">Vehicle Features</th>
                  <th className="p-6 text-sm font-semibold">Safari Van</th>
                  <th className="p-6 text-sm font-semibold text-[#E8D59B]">
                    Land Cruiser
                  </th>
                </tr>
              </thead>

              <tbody className="text-sm">
                {[
                  ["Passenger Capacity", "9–10 Seats", "7 Seats"],
                  ["Terrain", "Regular Safari Routes", "Rugged 4x4 Terrain"],
                  ["Best For", "Families & Groups", "Wildlife Safaris"],
                  ["Photography", "Large Windows", "Safari Pop-up Roof"],
                  ["Transmission", "Manual", "Automatic"],
                  ["Fuel", "Diesel", "Diesel"],
                ].map((row, index) => (
                  <tr
                    key={row[0]}
                    className={index % 2 === 0 ? "bg-[#F7F7F2]" : "bg-white"}
                  >
                    {row.map((value, column) => (
                      <td
                        key={column}
                        className={`border-b border-gray-100 p-6 ${
                          column === 0
                            ? "font-semibold text-[#102D1D]"
                            : "text-gray-600"
                        }`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-center text-xs text-gray-400">
            Vehicle availability and specifications should be confirmed when booking.
          </p>
        </div>
      </section>

      {/* ==================================================
          WHY CHOOSE US
      ================================================== */}
      <section className="relative overflow-hidden bg-[#102D1D] px-6 py-24 text-white lg:px-10">

        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[130px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#D4AF37]">
              Why Choose Renlen
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              Trusted Safari Transport Experts
            </h2>

            <p className="mt-6 text-sm leading-8 text-white/65 sm:text-base">
              We focus on reliable transport, comfortable vehicles and
              personalised service to help make your Kenyan safari memorable.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {[
              {
                icon: "🚙",
                title: "Modern Safari Fleet",
                description:
                  "Choose from safari-ready vehicles suited to different group sizes and travel needs.",
              },
              {
                icon: "🦁",
                title: "Safari Experience",
                description:
                  "Explore Kenya's iconic destinations with knowledgeable local safari professionals.",
              },
              {
                icon: "✦",
                title: "Personalised Service",
                description:
                  "Enjoy a straightforward booking experience and vehicle options suited to your plans.",
              },
            ].map((item, index) => (
              <article
                key={index}
                className="group rounded-[22px] border border-white/10 bg-white/[0.04] p-9 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50 hover:bg-white/[0.08]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-3xl transition group-hover:bg-[#D4AF37]">
                  {item.icon}
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-white/60">
                  {item.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* ==================================================
          BOOKING CTA
      ================================================== */}
      <section className="relative overflow-hidden bg-[#07140D] px-6 py-24 text-center text-white">

        <div className="absolute inset-0 opacity-20">
          <img
            src={image0}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-[#07140D]/85" />
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">

          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#D4AF37]">
            Your Journey Starts Here
          </p>

          <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Ready for Your Next
            <span className="block text-[#D4AF37]">
              Safari Adventure?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
            Choose your preferred vehicle and let Renlen Tours & Safaris help
            you plan your next journey across Kenya.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <a
              href="https://wa.me/254717554177"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#D4AF37] px-9 py-4 text-sm font-bold text-[#102D1D] transition hover:-translate-y-1 hover:bg-[#E8C65C]"
            >
              Start Booking →
            </a>

            <Link
              to="/contact"
              className="rounded-full border border-white/40 px-9 py-4 text-sm font-semibold text-white transition hover:border-[#D4AF37] hover:bg-white/10"
            >
              Contact Us
            </Link>

          </div>
        </div>
      </section>

      {/* ==================================================
          VEHICLE DETAILS MODAL
      ================================================== */}
      {selectedVehicle && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={closeVehicle}
          role="presentation"
        >
          <div
            className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-[24px] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedVehicle.name} details`}
          >

            <button
              type="button"
              onClick={closeVehicle}
              aria-label="Close vehicle details"
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-xl text-white transition hover:bg-[#D4AF37] hover:text-black"
            >
              ×
            </button>

            <div className="grid lg:grid-cols-2">

              {/* Gallery */}
              <div className="bg-[#07140D]">

                <div className="relative h-[300px] sm:h-[420px] lg:h-full lg:min-h-[650px]">

                  <img
                    src={selectedVehicle.gallery[selectedImage]}
                    alt={selectedVehicle.name}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E8D59B]">
                      Vehicle Gallery
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-white">
                      {selectedVehicle.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    aria-label="Previous vehicle image"
                    onClick={() =>
                      setSelectedImage((current) =>
                        (current - 1 + selectedVehicle.gallery.length) %
                        selectedVehicle.gallery.length
                      )
                    }
                    className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    aria-label="Next vehicle image"
                    onClick={() =>
                      setSelectedImage((current) =>
                        (current + 1) % selectedVehicle.gallery.length
                      )
                    }
                    className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-[#D4AF37] hover:text-black"
                  >
                    ›
                  </button>
                </div>

                <div className="flex gap-3 overflow-x-auto bg-[#07140D] p-4">
                  {selectedVehicle.gallery.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      aria-label={`View vehicle image ${index + 1}`}
                      className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        selectedImage === index
                          ? "border-[#D4AF37]"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="p-6 sm:p-9 lg:p-10">

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#A9872C]">
                  Renlen Safari Fleet
                </p>

                <h2 className="mt-4 text-3xl font-bold text-[#102D1D] sm:text-4xl">
                  {selectedVehicle.name}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  {selectedVehicle.type}
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <span className="text-lg tracking-widest text-[#D4AF37]">
                    ★★★★★
                  </span>
                  <span className="text-sm font-bold text-[#102D1D]">
                    {selectedVehicle.rating}
                  </span>
                </div>

                <p className="mt-7 text-sm leading-8 text-gray-600">
                  {selectedVehicle.description}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">

                  {[
                    ["Passenger Capacity", selectedVehicle.seats],
                    ["Transmission", selectedVehicle.transmission],
                    ["Fuel Type", selectedVehicle.fuel],
                    ["Location", selectedVehicle.location],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl bg-[#F5F6F1] p-4"
                    >
                      <p className="text-[10px] uppercase tracking-widest text-gray-500">
                        {label}
                      </p>
                      <p className="mt-2 break-words text-sm font-bold text-[#102D1D]">
                        {value}
                      </p>
                    </div>
                  ))}

                </div>

                <div className="mt-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-[#102D1D]">
                    Vehicle Features
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedVehicle.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-medium text-[#81651E]"
                      >
                        ✓ {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-9 border-t border-gray-100 pt-7">
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    Starting from
                  </p>

                  <p className="mt-2 text-4xl font-bold text-[#102D1D]">
                    ${selectedVehicle.price}
                    <span className="ml-2 text-sm font-medium text-gray-500">
                      / day
                    </span>
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3">

                  <a
                    href={getWhatsAppLink(selectedVehicle)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-[#1B8B50] px-6 py-4 text-center text-sm font-bold text-white transition hover:bg-[#126D3D]"
                  >
                    Book This Vehicle on WhatsApp →
                  </a>

                  <button
                    type="button"
                    onClick={closeVehicle}
                    className="rounded-full border border-gray-200 px-6 py-4 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                  >
                    Close Details
                  </button>

                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================
          FOOTER
      ================================================== */}
      <footer className="relative overflow-hidden bg-[#050D08] px-6 pb-8 pt-16 text-white lg:px-10">

        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold tracking-wide text-[#D4AF37]">
              Renlen Tours & Safaris
            </h2>

            <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-white/40">
              Safari Experiences in Kenya
            </p>

            <p className="mt-6 text-sm leading-8 text-white/55">
              Professional safari vehicle hire services in Kajiado, Kenya.
              Comfortable vehicles and personalised travel experiences for
              your next adventure.
            </p>

            <a
              href="https://dennismusa.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-xs font-semibold text-[#D4AF37] transition hover:text-white"
            >
              Website by Dennis Musa →
            </a>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
              Quick Links
            </h3>

            <ul className="mt-7 space-y-4 text-sm text-white/55">
              <li>
                <Link to="/" className="transition hover:text-[#D4AF37]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="transition hover:text-[#D4AF37]">
                  Fleet
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-[#D4AF37]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#D4AF37]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
              Our Services
            </h3>

            <ul className="mt-7 space-y-4 text-sm text-white/55">
              <li>Safari Vehicle Hire</li>
              <li>Airport Transfers</li>
              <li>Group Tours</li>
              <li>Private Safari Trips</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
              Contact Information
            </h3>

            <ul className="mt-7 space-y-4 text-sm leading-7 text-white/55">
              <li>📍 Kajiado, Kenya</li>
              <li>
                <a href="tel:+254717554177" className="transition hover:text-[#D4AF37]">
                  📞 +254 717 554 177
                </a>
              </li>
              <li>
                <a href="mailto:renlentours@gmail.com" className="transition hover:text-[#D4AF37]">
                  ✉ renlentours@gmail.com
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/254717554177"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-bold text-[#102D1D] transition hover:bg-[#E8C65C]"
            >
              WhatsApp Booking →
            </a>
          </div>

        </div>

        <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-7 text-center">
          <p className="text-xs leading-6 text-white/40">
            © {new Date().getFullYear()} Renlen Tours & Safaris. All Rights Reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}

export default FleetShowcase;
