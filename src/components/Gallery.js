
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";
import img10 from "../assets/img10.jpg";
import img11 from "../assets/img11.jpg";

const slides = [img1, img2, img3];

const galleryImages = [
  { image: img1, title: "Into the Wild", category: "Safari Adventures" },
  { image: img2, title: "African Landscapes", category: "Nature & Scenery" },
  { image: img3, title: "Wildlife Encounters", category: "Wildlife" },
  { image: img4, title: "The Safari Experience", category: "Safari Adventures" },
  { image: img5, title: "Nature's Beauty", category: "Nature & Scenery" },
  { image: img6, title: "Moments in the Wild", category: "Wildlife" },
  { image: img7, title: "Explore Africa", category: "Safari Adventures" },
  { image: img8, title: "Golden Safari Moments", category: "Nature & Scenery" },
  { image: img9, title: "Wild and Free", category: "Wildlife" },
  { image: img10, title: "Unforgettable Journeys", category: "Safari Adventures" },
  { image: img11, title: "Wild ", category: "Wildlife" },
];

function Gallery() {
  const [current, setCurrent] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  // HERO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // CLOSE IMAGE PREVIEW WITH ESCAPE
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);

      if (event.key === "ArrowRight") {
        setSelectedImage((prev) => {
          if (!prev) return null;
          return galleryImages[
            (galleryImages.indexOf(prev) + 1) % galleryImages.length
          ];
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((prev) => {
          if (!prev) return null;
          return galleryImages[
            (galleryImages.indexOf(prev) - 1 + galleryImages.length) %
              galleryImages.length
          ];
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filters = [
    "All",
    "Safari Adventures",
    "Wildlife",
    "Nature & Scenery",
  ];

  const filteredImages =
    activeFilter === "All"
      ? galleryImages
      : galleryImages.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#f8f8f5] text-gray-900 overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative h-[65vh] min-h-[480px] overflow-hidden isolate bg-[#082d19]">

        {slides.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ${
              current === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image}
              alt={`African safari experience ${index + 1}`}
              className="w-full h-full object-cover scale-105"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 h-full flex items-center">
          <div className="max-w-3xl text-white">

            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-[#D4AF37]" />
              <span className="uppercase tracking-[5px] text-[#D4AF37] text-xs sm:text-sm font-semibold">
                Renlen Tours & Safaris
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] mb-7">
              Every Journey
              <br />
              <span className="text-[#D4AF37] italic font-light">
                Tells a Story.
              </span>
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-8 max-w-xl mb-9">
              Discover the beauty of Africa through extraordinary wildlife
              encounters, breathtaking landscapes and unforgettable safari
              moments.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#gallery"
                className="bg-[#D4AF37] hover:bg-[#bd982b] text-black px-8 py-4 rounded-full font-bold text-sm transition duration-300"
              >
                Explore Gallery <span className="ml-2">↗</span>
              </a>

              <Link
                to="/contact"
                className="border border-white/70 hover:bg-white hover:text-black text-white px-8 py-4 rounded-full font-semibold text-sm transition duration-300"
              >
                Plan Your Safari
              </Link>
            </div>
          </div>
        </div>

        {/* SLIDER CONTROLS */}
        <div className="absolute bottom-9 right-8 md:right-14 z-20 flex items-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Show slide ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                current === index
                  ? "w-12 bg-[#D4AF37]"
                  : "w-5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-9 left-8 md:left-14 text-white/70 text-xs tracking-[3px] uppercase">
          Discover · Experience · Remember
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <span className="text-[#B08D27] uppercase tracking-[5px] text-xs font-bold">
            The Beauty of Africa
          </span>

          <h2 className="text-3xl sm:text-5xl font-bold mt-5 leading-tight">
            A Collection of
            <span className="block text-[#B08D27] font-light italic mt-2">
              Extraordinary Moments
            </span>
          </h2>

          <p className="text-gray-600 leading-8 mt-7 text-sm sm:text-base max-w-3xl mx-auto">
            From the open savannahs to spectacular wildlife encounters,
            explore a collection of moments that capture the spirit of
            travelling through Africa. Every photograph reflects the beauty,
            adventure and memories waiting to be discovered.
          </p>

          <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mt-9" />
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section id="gallery" className="pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">

          {/* SECTION HEADER */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-7 mb-12">

            <div>
              <span className="text-[#B08D27] uppercase tracking-[4px] text-xs font-bold">
                Our Photo Collection
              </span>

              <h2 className="text-3xl sm:text-5xl font-bold mt-4">
                Moments Worth
                <span className="text-[#B08D27]"> Remembering</span>
              </h2>

              <p className="text-gray-500 mt-4 max-w-xl leading-7">
                Explore the landscapes, wildlife and experiences that make
                every African adventure unique.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {filteredImages.length} Photographs
            </span>
          </div>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-3 mb-10">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-3 rounded-full text-xs sm:text-sm font-semibold transition duration-300 ${
                  activeFilter === filter
                    ? "bg-[#123D2A] text-white shadow-lg"
                    : "bg-white text-gray-600 hover:bg-[#e9e5d8]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* IMAGE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {filteredImages.map((item, index) => (
              <button
                key={item.title}
                onClick={() => setSelectedImage(item)}
                className={`group relative text-left overflow-hidden rounded-2xl bg-gray-200 shadow-sm hover:shadow-2xl transition-all duration-500 ${
                  index === 0 && activeFilter === "All"
                    ? "lg:col-span-2 lg:row-span-2"
                    : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${
                    index === 0 && activeFilter === "All"
                      ? "h-[360px] sm:h-[500px] lg:h-full min-h-[420px]"
                      : "h-[300px] sm:h-[320px]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 group-hover:opacity-100 transition" />

                  <div className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-[#D4AF37] group-hover:text-black transition duration-300">
                    ↗
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white">
                    <span className="text-[#E3C66A] text-[10px] sm:text-xs uppercase tracking-[3px] font-semibold">
                      {item.category}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-bold mt-2">
                      {item.title}
                    </h3>

                    <p className="text-white/70 text-xs mt-3 opacity-0 group-hover:opacity-100 transition duration-300">
                      View photograph
                    </p>
                  </div>
                </div>
              </button>
            ))}

          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE HIGHLIGHTS ================= */}
      <section className="bg-[#102F22] text-white py-24 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-[#D4AF37] uppercase tracking-[5px] text-xs font-bold">
              Beyond The Photographs
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold mt-5">
              Experience Africa
              <span className="block italic text-[#D4AF37] font-light mt-2">
                For Yourself
              </span>
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-8">
              The best memories are made when you experience the destination
              firsthand. Discover the adventures that await you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                image: img8,
                number: "01",
                title: "Wildlife Adventures",
                description:
                  "Discover Africa's incredible wildlife and experience the beauty of animals in their natural habitat.",
              },
              {
                image: img9,
                number: "02",
                title: "Scenic Landscapes",
                description:
                  "Explore breathtaking scenery, beautiful horizons and the unforgettable landscapes of Africa.",
              },
              {
                image: img10,
                number: "03",
                title: "Unforgettable Safaris",
                description:
                  "Create lasting memories through guided journeys and authentic African safari experiences.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-500"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-7">
                  <span className="text-[#D4AF37] text-xs tracking-[3px] font-bold">
                    EXPERIENCE {item.number}
                  </span>

                  <h3 className="text-xl font-bold mt-3 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 text-sm leading-7">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= BOOKING CTA ================= */}
      <section className="relative py-24 px-6 overflow-hidden bg-[#f4f1e8]">

        <div className="absolute -top-28 -right-20 w-80 h-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-[#123D2A]/10 blur-3xl" />

        <div className="relative max-w-4xl mx-auto text-center">

          <span className="uppercase tracking-[5px] text-[#B08D27] text-xs font-bold">
            Your Adventure Starts Here
          </span>

          <h2 className="text-3xl sm:text-5xl font-bold mt-5 leading-tight">
            Ready to Create Your
            <span className="block text-[#B08D27] italic font-light mt-2">
              Own African Story?
            </span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6 mb-9 leading-8">
            Let us help you plan an unforgettable safari. Discover remarkable
            destinations, incredible wildlife and experiences worth remembering.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://wa.me/254717554177"
              target="_blank"
              rel="noreferrer"
              className="bg-[#123D2A] hover:bg-[#1b5239] text-white px-9 py-4 rounded-full font-bold text-sm transition shadow-lg"
            >
              Book Your Safari ↗
            </a>

            <Link
              to="/contact"
              className="border border-[#123D2A] text-[#123D2A] hover:bg-[#123D2A] hover:text-white px-9 py-4 rounded-full font-bold text-sm transition"
            >
              Contact Our Team
            </Link>
          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#091b14] text-white pt-16 pb-8 px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold text-[#D4AF37]">
              Renlen Tours
            </h2>

            <p className="text-gray-400 text-sm leading-7 mt-5">
              Discover Africa with memorable journeys, professional safari
              experiences and a passion for exploring the wild.
            </p>

            <p className="text-gray-500 text-xs mt-5">
              Website designed & developed by Dennis Musa
            </p>

            <a
              href="https://dennismusa.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-block text-[#D4AF37] text-sm mt-3 hover:underline"
            >
              Developer Portfolio ↗
            </a>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-[#D4AF37]">Home</Link></li>
              <li><Link to="/vehicles" className="hover:text-[#D4AF37]">Fleet</Link></li>
              <li><Link to="/gallery" className="hover:text-[#D4AF37]">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37]">Contact</Link></li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="font-bold text-lg mb-6">Our Services</h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>Safari Vehicle Hire</li>
              <li>Airport Transfers</li>
              <li>Group Tours</li>
              <li>Private Safari Trips</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-bold text-lg mb-6">Get In Touch</h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>📍 Kajiado, Kenya</li>
              <li>📞 +254 717 554 177</li>
              <li>✉ renlentours@gmail.com</li>
            </ul>

            <a
              href="https://wa.me/254717554177"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-7 bg-[#D4AF37] hover:bg-[#bd982b] text-black px-6 py-3 rounded-full text-sm font-bold transition"
            >
              WhatsApp Booking ↗
            </a>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 mt-14 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Renlen Tours & Safaris. All Rights Reserved.</p>
          <p>Explore Africa. Experience More.</p>
        </div>
      </footer>

      {/* ================= IMAGE LIGHTBOX ================= */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white text-3xl hover:text-[#D4AF37] transition"
            aria-label="Close image preview"
          >
            ×
          </button>

          <button
            onClick={(event) => {
              event.stopPropagation();
              const index = galleryImages.indexOf(selectedImage);
              setSelectedImage(
                galleryImages[
                  (index - 1 + galleryImages.length) % galleryImages.length
                ]
              );
            }}
            className="absolute left-3 sm:left-8 text-white text-4xl hover:text-[#D4AF37] transition"
            aria-label="Previous image"
          >
            ‹
          </button>

          <div
            className="max-w-5xl w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />

            <div className="text-center mt-5">
              <p className="text-[#D4AF37] text-xs uppercase tracking-[3px]">
                {selectedImage.category}
              </p>
              <h3 className="text-white text-xl sm:text-2xl font-bold mt-2">
                {selectedImage.title}
              </h3>
            </div>
          </div>

          <button
            onClick={(event) => {
              event.stopPropagation();
              const index = galleryImages.indexOf(selectedImage);
              setSelectedImage(
                galleryImages[(index + 1) % galleryImages.length]
              );
            }}
            className="absolute right-3 sm:right-8 text-white text-4xl hover:text-[#D4AF37] transition"
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}

    </div>
  );
}

export default Gallery;
