
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaWhatsapp,
  FaCompass,
  
  FaHeart,
  FaGlobeAfrica,
  FaCar,
  FaPlane,
  FaUsers,
  FaBinoculars,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaLeaf,
  FaStar,
} from "react-icons/fa";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import ceoImage from "../assets/imageceo.jpg";

const whatsapp = "https://wa.me/254717554177";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const services = [
  {
    icon: <FaBinoculars />,
    title: "Wildlife Safaris",
    description:
      "Experience Kenya's incredible wildlife through memorable guided safari adventures.",
  },
  {
    icon: <FaCar />,
    title: "Safari Vehicle Hire",
    description:
      "Travel comfortably with reliable safari vehicles for private and group adventures.",
  },
  {
    icon: <FaPlane />,
    title: "Airport Transfers",
    description:
      "Enjoy convenient and dependable airport transfers to make your journey easier.",
  },
  {
    icon: <FaUsers />,
    title: "Private & Group Tours",
    description:
      "Explore Africa with personalised experiences designed around your travel needs.",
  },
];

const values = [
  {
    icon: <FaHeart />,
    title: "Your Comfort Matters",
    description:
      "We aim to make every journey comfortable, enjoyable and memorable.",
  },
  {
    icon: <FaCompass />,
    title: "Personal Experiences",
    description:
      "Every traveller deserves an experience that reflects their interests and expectations.",
  },
  {
    icon: <FaGlobeAfrica />,
    title: "Adventure & Discovery",
    description:
      "We help travellers discover the beauty, wildlife and culture of Africa.",
  },
  {
    icon: <FaLeaf />,
    title: "Respect for Nature",
    description:
      "We value responsible travel and appreciation of Africa's natural heritage.",
  },
];

const About = () => {
  return (
    <main className="overflow-hidden bg-white text-gray-800">

      {/* HERO */}
      <section
        className="relative isolate h-[68vh] min-h-[480px] max-h-[600px] overflow-hidden bg-[#06170E]"

        style={{
  backgroundImage: `url(${img1})`,
}}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#061b11]/95 via-[#092d1c]/75 to-black/30" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 md:px-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.35em] text-[#D4AF37]">
              <span className="h-[2px] w-10 bg-[#D4AF37]" />
              Welcome to Renlen Tours & Safaris
            </p>

            <h1 className="mb-7 text-5xl font-bold leading-tight text-white md:text-7xl">
              Discover Africa.
              <span className="block text-[#D4AF37]">
                Experience the Extraordinary.
              </span>
            </h1>

            <p className="mb-9 max-w-2xl text-lg leading-8 text-gray-200">
              We create memorable African travel experiences, connecting
              travellers with breathtaking landscapes, incredible wildlife
              and the beauty of Kenya.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-8 py-4 font-bold text-[#102719] transition hover:bg-white"
              >
                Plan Your Safari <FaArrowRight />
              </Link>

              <Link
                to="/tours"
                className="rounded-full border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#0D4825]"
              >
                Explore Tours
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-2 w-full bg-[#D4AF37]" />
      </section>

 {/* CEO SECTION */}
      <section className="bg-[#F6F7F3] px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-4 font-bold uppercase tracking-[0.3em] text-[#B28A22]">
              Leadership
            </p>
            <h2 className="text-4xl font-bold text-[#0D4825] md:text-5xl">
              Meet Our CEO
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
              The leadership behind Renlen Tours and Safaris is committed
              to creating memorable travel experiences and sharing the
              beauty of Africa with the world.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="grid overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2"
          >
            <div className="relative min-h-[420px]">
              <img
                src={ceoImage}
                alt="CEO of Renlen Tours and Safaris"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-14">
              <span className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#B28A22]">
                Renlen Tours & Safaris
              </span>

              <h3 className="mb-3 text-3xl font-bold text-[#0D4825] md:text-4xl">
                Chief Executive Officer
              </h3>

              <div className="mb-7 h-1 w-16 rounded-full bg-[#D4AF37]" />

              <p className="mb-5 leading-8 text-gray-600">
                At Renlen Tours and Safaris, we believe that travel is
                more than visiting destinations. It is about creating
                connections, discovering new experiences and making
                memories that last a lifetime.
              </p>

              <p className="mb-8 leading-8 text-gray-600">
                Our commitment is to deliver thoughtful travel experiences,
                attentive service and unforgettable adventures across
                Kenya and beyond.
              </p>

              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-3 rounded-full bg-[#0D4825] px-7 py-4 font-semibold text-white transition hover:bg-[#D4AF37] hover:text-[#102719]"
              >
                Connect With Us <FaArrowRight />
              </a>
            </div>
          </motion.div>
        </div>
      </section>



      {/* WHO WE ARE */}
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={img2}
              alt="African wildlife safari landscape"
              className="h-[480px] w-full rounded-2xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-7 -right-4 rounded-xl bg-[#0D4825] p-7 text-white shadow-xl md:-right-7">
              <FaGlobeAfrica className="mb-3 text-3xl text-[#D4AF37]" />
              <p className="text-2xl font-bold">Explore Africa</p>
              <p className="text-sm text-gray-200">One journey at a time</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 font-bold uppercase tracking-[0.25em] text-[#B28A22]">
              Who We Are
            </p>

            <h2 className="mb-7 text-4xl font-bold leading-tight text-[#0D4825] md:text-5xl">
              Your Gateway to
              <span className="block">Unforgettable Africa</span>
            </h2>

            <p className="mb-5 leading-8 text-gray-600">
              Renlen Tours and Safaris is a Kenyan tour and safari company
              based in Kajiado, Kenya. We are passionate about helping
              travellers experience the beauty of Africa through meaningful
              journeys and memorable adventures.
            </p>

            <p className="mb-8 leading-8 text-gray-600">
              From exciting wildlife safaris to private tours, group
              adventures, vehicle hire and airport transfers, we aim to
              make every travel experience smooth, comfortable and rewarding.
            </p>

            <div className="mb-8 space-y-4">
              {[
                "Memorable wildlife experiences",
                "Private and group safari adventures",
                "Comfortable travel arrangements",
                "Personalised travel experiences",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <FaCheckCircle className="shrink-0 text-[#B28A22]" />
                  <span className="font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 font-bold text-[#0D4825] transition hover:text-[#B28A22]"
            >
              Talk to Our Team <FaArrowRight />
            </a>
          </motion.div>
        </div>
      </section>

     

      {/* DESTINATION BANNER */}
      <section
        className="relative bg-cover bg-center py-28"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=2000&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#061b11]/80" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <FaGlobeAfrica className="mx-auto mb-6 text-5xl text-[#D4AF37]" />

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Africa Is Calling.
            <span className="block text-[#D4AF37]">
              Let Your Adventure Begin.
            </span>
          </h2>

          <p className="mx-auto mb-9 max-w-2xl leading-8 text-gray-200">
            Discover the iconic landscapes of Amboseli, Tsavo and other
            incredible destinations. Let us help you create a journey
            worth remembering.
          </p>

          
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-4 font-bold uppercase tracking-[0.3em] text-[#B28A22]">
              What We Offer
            </p>
            <h2 className="text-4xl font-bold text-[#0D4825] md:text-5xl">
              Experiences Designed Around You
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
              Whether you are travelling alone, with family or in a group,
              we offer travel services to help make your journey memorable.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0D4825] text-2xl text-[#D4AF37] transition group-hover:bg-[#D4AF37] group-hover:text-[#0D4825]">
                  {service.icon}
                </div>

                <h3 className="mb-4 text-xl font-bold text-[#0D4825]">
                  {service.title}
                </h3>

                <p className="leading-7 text-gray-600">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-[#082D19] px-6 py-24 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-2xl border border-white/10 bg-white/5 p-9 md:p-12"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4AF37] text-2xl text-[#082D19]">
              <FaCompass />
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Our Mission
            </p>

            <h3 className="mb-5 text-3xl font-bold">
              Making Every Journey Meaningful
            </h3>

            <p className="leading-8 text-gray-300">
              To provide memorable and personalised travel experiences
              through quality service, thoughtful planning and a passion
              for discovering Africa.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-2xl border border-white/10 bg-white/5 p-9 md:p-12"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4AF37] text-2xl text-[#082D19]">
              <FaGlobeAfrica />
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Our Vision
            </p>

            <h3 className="mb-5 text-3xl font-bold">
              Inspiring Travel Across Africa
            </h3>

            <p className="leading-8 text-gray-300">
              To be a trusted travel partner known for meaningful
              experiences, memorable adventures and a genuine appreciation
              of Africa's natural and cultural treasures.
            </p>
          </motion.div>

        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-4 font-bold uppercase tracking-[0.3em] text-[#B28A22]">
              What Guides Us
            </p>
            <h2 className="text-4xl font-bold text-[#0D4825] md:text-5xl">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl bg-[#F7F8F5] p-8 text-center transition hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#0D4825] text-2xl text-[#D4AF37]">
                  {value.icon}
                </div>

                <h3 className="mb-4 text-xl font-bold text-[#0D4825]">
                  {value.title}
                </h3>

                <p className="leading-7 text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#F6F7F3] px-6 py-20 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">

          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3 text-[#B28A22]">
              <FaMapMarkerAlt className="text-xl" />
              <span className="text-sm font-bold uppercase tracking-[0.25em]">
                Proudly Based in Kenya
              </span>
            </div>

            <h2 className="mb-4 text-3xl font-bold text-[#0D4825] md:text-4xl">
              Your African Adventure Starts Here
            </h2>

            <p className="leading-8 text-gray-600">
              Find us in Kajiado, Kenya. Wherever you are travelling from,
              we are ready to help you plan your next adventure.
            </p>
          </div>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#0D4825] px-8 py-4 font-bold text-white transition hover:bg-[#D4AF37] hover:text-[#102719]"
          >
            <FaWhatsapp className="text-xl" />
            Contact Our Team
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#0D4825] px-6 py-24 text-center md:px-10">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-4xl">
          <div className="mb-6 flex justify-center gap-2 text-[#D4AF37]">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar key={star} />
            ))}
          </div>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Ready to Explore the Beauty of Africa?
          </h2>

          <p className="mx-auto mb-9 max-w-2xl leading-8 text-gray-200">
            Let Renlen Tours and Safaris help you plan an unforgettable
            journey. Your next adventure is only one conversation away.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-8 py-4 font-bold text-[#102719] transition hover:bg-white"
            >
              <FaWhatsapp className="text-xl" />
              Book Your Safari
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/50 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-[#0D4825]"
            >
              Contact Us <FaArrowRight />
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

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Renlen Tours on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-3xl text-white shadow-2xl transition hover:scale-110"
      >
        <FaWhatsapp />
      </a>

    </main>
  );
};

export default About;
