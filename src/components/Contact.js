
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaWhatsapp,
  FaArrowRight,
  FaCompass,
  FaShieldAlt,
  FaStar,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
 
  FaChevronDown,
} from "react-icons/fa";

import img6 from "../assets/img6.jpg";

function Contact() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [submitStatus, setSubmitStatus] = useState("");

  const whatsapp = "https://wa.me/254717554177";
  const email = "renlentours@gmail.com";
  const phone = "+254717554177";

  const faqs = [
    {
      q: "Is East Africa safe to visit?",
      a: "Yes. Our safari experiences are planned with your safety and comfort in mind. We work with experienced guides who understand the destinations and help make your journey enjoyable.",
    },
    {
      q: "When is the best time to go on safari?",
      a: "June to October is a popular period for wildlife viewing and the Great Migration. However, East Africa offers rewarding safari experiences throughout the year.",
    },
    {
      q: "What is included in your safari packages?",
      a: "Inclusions depend on your selected package. They may include transport, an experienced guide, park fees, accommodation and game drives. We clarify all inclusions when preparing your quotation.",
    },
    {
      q: "How do I book and is a deposit required?",
      a: "Contact our team with your travel details and preferred experience. We will share available options, a quotation and the booking requirements before confirmation.",
    },
    {
      q: "Can I request a customised safari?",
      a: "Absolutely. We can help plan a safari around your preferred destinations, travel dates, group size, budget and travel style.",
    },
  ];

  // ================= WHATSAPP FORM SUBMISSION =================

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.trim();
    const emailAddress = formData.get("email")?.trim();
    const phoneNumber = formData.get("phone")?.trim();
    const safariType = formData.get("vehicle");
    const destination = formData.get("destination")?.trim() || "Not specified";
    const travelDate = formData.get("travel_date") || "Flexible";
    const guests = formData.get("guests") || "Not specified";
    const message = formData.get("message")?.trim() || "No additional message";

    if (!name || !emailAddress || !phoneNumber || !safariType) {
      setSubmitStatus("error");
      return;
    }

    const whatsappMessage = `
🌍 *NEW SAFARI ENQUIRY*
━━━━━━━━━━━━━━━━━━━━

👤 *CUSTOMER DETAILS*

Name: ${name}
Email: ${emailAddress}
Phone: ${phoneNumber}

🦁 *SAFARI DETAILS*

Safari Type: ${safariType}
Destination: ${destination}
Travel Date: ${travelDate}
Number of Guests: ${guests}

💬 *ADDITIONAL MESSAGE*

${message}

━━━━━━━━━━━━━━━━━━━━
Sent via Renlen Tours & Safaris Website.
`;

    const whatsappURL = `https://wa.me/254717554177?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setSubmitStatus("success");

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    form.reset();
  };

  return (
    <main className="bg-[#071b12] text-white overflow-hidden">

      {/* ================= HERO ================= */}

      <section className="relative h-[65vh] min-h-[480px] overflow-hidden isolate bg-[#082d19]">

        {/* Background image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${img6})` }}
        />

        {/* Image overlays */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#061d12]/95 via-[#082d19]/75 to-[#082d19]/25" />

        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#061d12]/70 via-transparent to-black/20" />

        {/* Decorative glow */}
        <div className="absolute z-[2] top-10 right-10 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-24">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Hero content */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >

              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#D4AF37]/40 bg-black/25 backdrop-blur-md mb-6">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                <span className="text-[#F4D77B] text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase">
                  Your African Adventure Starts Here
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.12] tracking-tight">
                Let's Make Your Next Journey{" "}
                <span className="text-[#D4AF37]">Unforgettable.</span>
              </h1>

              <p className="mt-6 text-gray-200 text-base sm:text-lg leading-relaxed max-w-xl">
                Discover the magic of Africa with Renlen Tours and Safaris.
                From breathtaking wildlife encounters to unforgettable
                adventures, we bring your dream safari to life.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-9">

                <Link
                  to="/tours"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#D4AF37] hover:bg-[#e8c65a] text-[#082d19] font-bold transition-all duration-300 hover:-translate-y-1 shadow-xl"
                >
                  Explore Our Tours
                  <FaArrowRight />
                </Link>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold transition-all duration-300"
                >
                  <FaWhatsapp className="text-xl" />
                  Plan Your Safari
                </a>

              </div>

              <div className="flex flex-wrap gap-x-7 gap-y-4 mt-10 pt-7 border-t border-white/20">

                <div className="flex items-center gap-3">
                  <FaCompass className="text-[#D4AF37] text-xl" />
                  <span className="text-sm text-gray-200 font-medium">
                    Tailor-Made Safaris
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaShieldAlt className="text-[#D4AF37] text-xl" />
                  <span className="text-sm text-gray-200 font-medium">
                    Trusted Experiences
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaStar className="text-[#D4AF37] text-xl" />
                  <span className="text-sm text-gray-200 font-medium">
                    Memorable Adventures
                  </span>
                </div>

              </div>
            </motion.div>

            {/* Hero contact card */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="hidden lg:flex justify-end"
            >
              <div className="w-full max-w-sm p-7 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl">

                <span className="text-[#F4D77B] text-xs font-bold uppercase tracking-[0.2em]">
                  Let's Get You Going
                </span>

                <h2 className="text-2xl font-bold text-white mt-3 leading-snug">
                  Your dream African safari is just one conversation away.
                </h2>

                <p className="text-gray-300 text-sm leading-relaxed mt-4">
                  Tell us where you want to go. Our team will help you plan
                  an experience worth remembering.
                </p>

                <div className="h-px bg-white/20 my-6" />

                <div className="space-y-4 text-sm text-gray-200">
                  <div className="flex items-center gap-3">
                    <FaWhatsapp className="text-[#D4AF37] text-lg" />
                    <span>+254 717 554 177</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCompass className="text-[#D4AF37] text-lg" />
                    <span>Kajiado, Kenya</span>
                  </div>
                </div>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-[#e8c65a] text-[#082d19] font-bold transition-all duration-300"
                >
                  Get a Free Quote
                  <FaArrowRight />
                </a>

              </div>
            </motion.div>

          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 h-16 bg-gradient-to-t from-[#082d19]/40 to-transparent pointer-events-none" />

      </section>

      {/* ================= CONTACT FORM ================= */}

      <section className="py-24 px-5 sm:px-8" id="quote">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-20">

          {/* CONTACT DETAILS */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <p className="text-[#d4af37] uppercase tracking-[4px] text-sm font-semibold mb-5">
              Let's Talk
            </p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Let's Plan Something
              <span className="text-[#d4af37]"> Extraordinary.</span>
            </h2>

            <p className="text-gray-400 leading-8 mb-10 max-w-lg">
              Have a question, need a quotation or already know where you
              want to go? Reach out to us. We would love to help make your
              safari experience memorable.
            </p>

            <div className="space-y-7">

              <a
                href="https://www.google.com/maps/search/?api=1&query=Kajiado%2C+Kenya"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37] text-xl">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 group-hover:text-[#d4af37] transition">
                    Our Location
                  </h3>
                  <p className="text-gray-400 text-sm">Kajiado, Kenya</p>
                </div>
              </a>

              <a
                href={`tel:${phone}`}
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37] text-xl">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 group-hover:text-[#d4af37] transition">
                    Call Us
                  </h3>
                  <p className="text-gray-400 text-sm">{phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37] text-xl">
                  <FaEnvelope />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 group-hover:text-[#d4af37] transition">
                    Email Us
                  </h3>
                  <p className="text-gray-400 text-sm">{email}</p>
                </div>
              </a>

              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center text-[#d4af37] text-xl">
                  <FaWhatsapp />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 group-hover:text-[#d4af37] transition">
                    WhatsApp
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Chat with our safari team
                  </p>
                </div>
              </a>

            </div>

            <div className="mt-12 p-6 rounded-2xl bg-white/[0.04] border border-white/10">
              <p className="text-[#d4af37] text-sm font-semibold mb-2">
                Prefer a direct conversation?
              </p>

              <p className="text-gray-400 text-sm leading-7 mb-5">
                Chat with our team directly and start discussing your
                next African adventure.
              </p>

              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#d4af37] font-semibold hover:gap-4 transition-all"
              >
                Start a WhatsApp conversation
                <FaArrowRight />
              </a>
            </div>

          </motion.div>

          {/* WHATSAPP QUOTE FORM */}

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#f8f7f1] text-[#14271b] rounded-3xl p-6 sm:p-10 shadow-2xl"
          >

            <div className="mb-8">
              <p className="text-[#9a7920] uppercase tracking-[3px] text-xs font-bold mb-3">
                Start Planning
              </p>

              <h2 className="text-3xl font-bold mb-3">
                Request a Safari Quote
              </h2>

              <p className="text-gray-600 text-sm leading-7">
                Share a few details about your trip. Your enquiry will be
                prepared in WhatsApp so you can send it directly to our team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name *
                  </label>

                  <input
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    className="contact-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email Address *
                  </label>

                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    maxLength={150}
                    className="contact-input"
                  />
                </div>

              </div>

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone Number *
                  </label>

                  <input
                    name="phone"
                    type="tel"
                    placeholder="+254..."
                    autoComplete="tel"
                    required
                    maxLength={25}
                    className="contact-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Safari Type *
                  </label>

                  <select
                    name="vehicle"
                    defaultValue=""
                    required
                    className="contact-input"
                  >
                    <option value="" disabled>
                      Select safari type
                    </option>
                    <option value="Private Safari">Private Safari</option>
                    <option value="Group Safari">Group Safari</option>
                    <option value="Luxury Safari">Luxury Safari</option>
                    <option value="Budget Safari">Budget Safari</option>
                    <option value="Family Safari">Family Safari</option>
                    <option value="Vehicle Hire">Vehicle Hire</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Preferred Destination
                  </label>

                  <input
                    name="destination"
                    type="text"
                    placeholder="e.g. Maasai Mara, Amboseli"
                    maxLength={150}
                    className="contact-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Travel Date
                  </label>

                  <input
                    name="travel_date"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className="contact-input"
                  />
                </div>

              </div>

              {/* NUMBER OF GUESTS */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Number of Guests
                </label>

                <select
                  name="guests"
                  defaultValue=""
                  className="contact-input"
                >
                  <option value="">Select number of guests</option>
                  <option value="1 Person">1 Person</option>
                  <option value="2 People">2 People</option>
                  <option value="3-5 People">3–5 People</option>
                  <option value="6-10 People">6–10 People</option>
                  <option value="11-20 People">11–20 People</option>
                  <option value="More than 20 People">More than 20 People</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  rows="5"
                  maxLength={1500}
                  placeholder="Tell us about your travel plans, budget, number of guests or any special requests..."
                  className="contact-input resize-y"
                />
              </div>

              {/* SUCCESS MESSAGE */}

              {submitStatus === "success" && (
                <div
                  role="status"
                  className="rounded-xl bg-green-100 border border-green-200 text-green-800 p-4 text-sm flex items-start gap-3"
                >
                  <FaCheckCircle className="mt-0.5 shrink-0" />
                  <span>
                    Your enquiry is ready! WhatsApp has opened with your
                    safari details. Please press Send to submit your request.
                  </span>
                </div>
              )}

              {/* ERROR MESSAGE */}

              {submitStatus === "error" && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-100 border border-red-200 text-red-800 p-4 text-sm"
                >
                  Please complete all required fields before submitting.
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                onClick={() => setSubmitStatus("")}
                className="w-full bg-[#123c26] hover:bg-[#1b5636] text-white font-bold py-4 rounded-xl transition duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <FaWhatsapp className="text-xl text-[#D4AF37]" />
                Send Enquiry via WhatsApp
                <FaArrowRight className="text-[#D4AF37]" />
              </button>

              <p className="text-center text-xs text-gray-500">
                Your enquiry opens in WhatsApp. You will need to press Send
                to deliver it to our team.
              </p>

            </form>

          </motion.div>

        </div>
      </section>

      {/* ================= LOCATION ================= */}

      <section className="px-5 sm:px-8 pb-24">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">

            <div>
              <p className="text-[#d4af37] uppercase tracking-[4px] text-xs font-bold mb-4">
                Find Us
              </p>

              <h2 className="text-3xl md:text-4xl font-bold">
                Our Location
              </h2>

              <p className="text-gray-400 mt-3">
                Kajiado, Kenya
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Kajiado%2C+Kenya"
              target="_blank"
              rel="noreferrer"
              className="text-[#d4af37] font-semibold hover:underline"
            >
              Open in Google Maps →
            </a>

          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">

            <iframe
              title="Renlen Tours and Safaris location in Kajiado, Kenya"
              src="https://www.google.com/maps?q=Kajiado%2C%20Kenya&output=embed"
              className="w-full h-[350px] md:h-[450px] grayscale-[25%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="py-24 px-5 sm:px-8 bg-[#0b2418]">

        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-14">

            <p className="text-[#d4af37] uppercase tracking-[4px] text-xs font-bold mb-4">
              Need to Know
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mb-5">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-400 leading-7">
              Find answers to some common questions before setting off
              on your African adventure.
            </p>

          </div>

          <div className="space-y-4">

            {faqs.map((item, index) => (

              <div
                key={index}
                className="border border-white/10 rounded-2xl bg-white/[0.035] overflow-hidden hover:border-[#d4af37]/40 transition"
              >

                <button
                  type="button"
                  onClick={() =>
                    setOpenFAQ(openFAQ === index ? null : index)
                  }
                  aria-expanded={openFAQ === index}
                  className="w-full flex items-center justify-between gap-5 text-left px-6 py-6"
                >

                  <span className="font-semibold text-white md:text-lg">
                    {item.q}
                  </span>

                  <span className="w-9 h-9 shrink-0 rounded-full border border-[#d4af37]/50 text-[#d4af37] flex items-center justify-center">
                    <FaChevronDown
                      className={`transition-transform duration-300 ${
                        openFAQ === index ? "rotate-180" : ""
                      }`}
                    />
                  </span>

                </button>

                <AnimatePresence initial={false}>

                  {openFAQ === index && (

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >

                      <p className="px-6 pb-6 text-gray-400 leading-8 text-sm md:text-base">
                        {item.a}
                      </p>

                    </motion.div>

                  )}

                </AnimatePresence>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="relative py-28 px-5 sm:px-8 overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12),transparent_65%)]" />

        <div className="relative max-w-4xl mx-auto text-center">

          <p className="text-[#d4af37] uppercase tracking-[4px] text-xs font-bold mb-6">
            Your Journey Awaits
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-7">
            Discover Africa.
            <span className="block text-[#d4af37]">
              Experience the Extraordinary.
            </span>
          </h2>

          <p className="text-gray-400 text-base md:text-lg leading-8 max-w-2xl mx-auto mb-10">
            Let Renlen Tours and Safaris help you create a journey filled
            with remarkable landscapes, incredible wildlife and lasting
            memories.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="bg-[#d4af37] hover:bg-[#edc84f] text-[#102417] font-bold px-9 py-4 rounded-full transition duration-300"
            >
              Get Your Free Quote →
            </a>

            <a
              href={`mailto:${email}`}
              className="border border-white/20 hover:border-[#d4af37] hover:text-[#d4af37] px-9 py-4 rounded-full transition duration-300"
            >
              Email Our Team
            </a>

          </div>

        </div>

      </section>

      {/* ================= FLOATING WHATSAPP ================= */}

      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Renlen Tours on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1fbd5b] text-white shadow-2xl flex items-center justify-center text-2xl transition hover:scale-110"
      >
        <FaWhatsapp />
      </a>

      {/* ================= FOOTER ================= */}

      <footer className="bg-[#040e09] border-t border-white/10 pt-16 pb-8">

        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

            {/* BRAND */}

            <div>

              <h2 className="text-2xl font-bold text-[#d4af37] mb-4">
                Renlen Tours
                <span className="block text-white text-sm tracking-[4px] font-medium mt-1">
                  AND SAFARIS
                </span>
              </h2>

              <p className="text-gray-400 text-sm leading-8 mb-5">
                Discover East Africa with professional safari planning,
                comfortable travel and unforgettable experiences.
              </p>

              <p className="text-gray-600 text-xs mb-2">
                Website designed & developed by Dennis Musa
              </p>

              <a
                href="https://dennismusa.netlify.app/"
                target="_blank"
                rel="noreferrer"
                className="text-[#d4af37] hover:underline text-sm font-semibold"
              >
                View Developer Portfolio →
              </a>

            </div>

            {/* QUICK LINKS */}

            <div>

              <h3 className="font-bold text-lg mb-6">
                Explore
              </h3>

              <ul className="space-y-4 text-gray-400 text-sm">

                <li>
                  <Link to="/" className="hover:text-[#d4af37] transition">
                    Home
                  </Link>
                </li>

                <li>
                  <Link to="/tours" className="hover:text-[#d4af37] transition">
                    Tours
                  </Link>
                </li>

                <li>
                  <Link to="/vehicles" className="hover:text-[#d4af37] transition">
                    Our Fleet
                  </Link>
                </li>

                <li>
                  <Link to="/gallery" className="hover:text-[#d4af37] transition">
                    Gallery
                  </Link>
                </li>

                <li>
                  <Link to="/contact" className="hover:text-[#d4af37] transition">
                    Contact Us
                  </Link>
                </li>

              </ul>

            </div>

            {/* SERVICES */}

            <div>

              <h3 className="font-bold text-lg mb-6">
                Our Services
              </h3>

              <ul className="space-y-4 text-gray-400 text-sm">
                <li>Safari Vehicle Hire</li>
                <li>Airport Transfers</li>
                <li>Group Tours</li>
                <li>Private Safari Trips</li>
                <li>Custom Safari Experiences</li>
              </ul>

            </div>

            {/* CONTACT */}

            <div>

              <h3 className="font-bold text-lg mb-6">
                Contact Details
              </h3>

              <ul className="space-y-4 text-gray-400 text-sm">

                <li className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-[#d4af37] mt-1 shrink-0" />
                  Kajiado, Kenya
                </li>

                <li className="flex items-center gap-3">
                  <FaPhoneAlt className="text-[#d4af37] shrink-0" />
                  <a href={`tel:${phone}`} className="hover:text-[#d4af37] transition">
                    {phone}
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <FaEnvelope className="text-[#d4af37] mt-1 shrink-0" />
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-[#d4af37] transition break-all"
                  >
                    {email}
                  </a>
                </li>

              </ul>

              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-6 bg-[#d4af37] hover:bg-[#edc84f] text-[#102417] font-bold px-6 py-3 rounded-full text-sm transition"
              >
                <FaWhatsapp />
                WhatsApp Booking
              </a>

            </div>

          </div>

          {/* FOOTER BOTTOM */}

          <div className="border-t border-white/10 mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-center">

            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} Renlen Tours and Safaris. All Rights Reserved.
            </p>

            <p className="text-gray-600 text-xs">
              Explore More. Experience Africa.
            </p>

          </div>

        </div>

      </footer>

      {/* ================= INPUT STYLES ================= */}

      <style>{`
        .contact-input {
          width: 100%;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 14px 16px;
          outline: none;
          color: #14271b;
          font-size: 14px;
          transition: all .25s ease;
        }

        .contact-input:focus {
          border-color: #a8872d;
          box-shadow: 0 0 0 3px rgba(212,175,55,.16);
        }

        .contact-input::placeholder {
          color: #9ca3af;
        }

        .contact-input:disabled {
          opacity: .6;
          cursor: not-allowed;
        }
      `}</style>

    </main>
  );
}

export default Contact;
