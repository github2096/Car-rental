/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import emailjs from '@emailjs/browser';
import FloatingButtons from "./component/FloatingButtons";
import { useState, useEffect } from 'react';
import { FaFacebookF, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

import { 
  Car, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Star, 
  Menu, 
  X, 
  ChevronRight, 
  CreditCard, 
  Users,
  Airplay,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface CarItem {
  id: number;
  name: string;
  type: string;
  price: string;
  image: string;
  seats: number;
  features: string[];
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
     { name: 'About', href: '#About' },
    { name: 'Services', href: '#services' },
    { name: 'Our Fleet', href: '#fleet' },
     { name: 'Enquiry', href: '#enquiry' },
      { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
     { name: 'Testimonials', href: '#testimonials' },

  ];

return (
  <nav
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
     isScrolled 
  ? 'bg-white/90 backdrop-blur-md shadow-md py-3' 
  : 'bg-transparent py-5'
    }`}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

      {/* Logo Section */}
      <div className="flex items-center gap-3">
        <img
  src="/images/logo.jpeg"
  alt="Mahakal Travels"
  className="w-12 h-12 md:w-14 md:h-14 object-contain"
/>

        <h1
          className={`text-lg md:text-xl font-bold ${
            isScrolled ? 'text-brand-dark' : 'text-white'
          }`}
        >
          <span className="text-brand-primary">Mahakal Tours & Travels </span>
        </h1>
      </div>


        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-brand-primary ${
                isScrolled ? 'text-brand-dark' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:+919028913897" 
            className="flex items-center gap-2 bg-brand-primary text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-opacity-90 transition-all shadow-lg shadow-brand-primary/20"
          >
            <Phone size={16} />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-brand-primary" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium text-brand-dark hover:text-brand-primary py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:+919699333322" 
                className="flex items-center justify-center gap-2 bg-brand-primary text-white px-5 py-4 rounded-xl font-bold text-lg"
              >
                <Phone size={20} />
                <span>Book Via Call</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-black overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1920&auto=format&fit=crop"
          alt="Luxury Car"
          className="w-full h-full object-cover"
        />

        {/* Strong Dark Overlay */}
        <div className="absolute inset-0 bg-black/75"></div>

        {/* Premium Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>

          {/* TRUST BADGE */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-400 text-xs font-semibold mb-6">
            ⭐ 4.9 Rating • 500+ Happy Customers • Trusted Service
          </div>

          {/* HEADING */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Premium Rides <br />
            <span className="text-orange-500">Anytime, Anywhere</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-lg text-gray-300 mb-10 max-w-xl leading-relaxed">
            Experience safe, reliable and luxury travel across Pune & beyond.
            Clean cars, professional drivers, and zero hidden charges.
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#enquiry"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 shadow-xl shadow-orange-500/20 transition-all hover:scale-105"
            >
              Book Now
              <ChevronRight />
            </a>

            <a
              href="#fleet"
              className="border border-white/30 text-white px-8 py-4 rounded-xl font-semibold backdrop-blur hover:bg-white/10 transition"
            >
              View Fleet
            </a>
          </div>

          {/* STATS */}
          <div className="flex flex-wrap gap-10 text-white">
            <div>
              <h3 className="text-2xl font-bold text-orange-500">500+</h3>
              <p className="text-gray-400 text-sm">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-orange-500">5+</h3>
              <p className="text-gray-400 text-sm">Years Experience</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-orange-500">24/7</h3>
              <p className="text-gray-400 text-sm">Support</p>
            </div>
          </div>
        </div>

      

          {/* Glow */}
          <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-orange-500/20 blur-3xl"></div>
        </div>

      

      {/* SCROLL */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center">
        <span className="text-xs tracking-widest uppercase mb-2">
          Scroll
        </span>
        <div className="w-px h-10 bg-white/40"></div>
      </div>

    </section>
  );
};
const About = () => {
  return (
    <div id="About" className="bg-white text-black">

      {/* Banner */}
      <div className="mb-16 flex justify-center px-4">
        <div className="w-full max-w-6xl overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
          <img
           src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1600&auto=format&fit=crop"
            alt="Car Rental Banner"
            className="w-full h-[250px] md:h-[420px] object-cover hover:scale-105 transition duration-700"
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 space-y-14">

        {/* About */}
        <section>
          <h2 className="text-4xl font-extrabold mb-6 tracking-tight">
            About <span className="text-orange-500">Mahakal Travels</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We provide safe, reliable and premium travel experiences across Maharashtra.
            Whether it's airport transfers, corporate travel, or weekend getaways,
            we ensure comfort, punctuality, and a smooth ride every time.
          </p>
        </section>
        <div className="rounded-3xl overflow-hidden shadow-xl mb-10">
  <img
    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
    alt="Luxury Car"
    className="w-full h-[300px] object-cover"
  />
</div>

        {/* Mission + Vision */}
        <div className="grid md:grid-cols-2 gap-8">

          <div className="p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-3">
              Our Mission
            </h3>
            <p className="text-gray-600">
              Deliver high-quality transportation with professionalism,
              affordability, and customer-first service.
            </p>
          </div>

          <div className="p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-3">
              Our Vision
            </h3>
            <p className="text-gray-600">
              Become Maharashtra’s most trusted cab service by providing
              seamless and safe travel experiences.
            </p>
          </div>

        </div>

        {/* Founder */}
        <div className="bg-black text-white p-10 rounded-3xl shadow-xl relative overflow-hidden flex flex-col md:flex-row gap-6 items-center">

  <img
    src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=500&auto=format&fit=crop"
    alt="Founder"
    className="w-28 h-28 rounded-full object-cover border-4 border-orange-500"
  />

  <div>
    <h4 className="text-2xl font-bold text-orange-400 mb-4">
      A Word From Founder
    </h4>

    <p className="italic text-gray-300 leading-relaxed">
      "Our goal is simple — provide safe and premium travel experience.
      Every ride matters, and we ensure quality over everything."
    </p>

    <p className="mt-4 font-semibold text-white">
      — Founder, Mahakal Travels
    </p>
  </div>
</div>
      </div>
    </div>
  );
};
const ServicesSection = () => {
  const services = [
    {
      title: 'Local Trip',
      desc: 'Affordable local city travel for your errands, shopping, or office commute in Pune.',
      icon: <MapPin size={30} />,
    },
    {
      title: 'Airport Transfer',
      desc: 'Timely and comfortable pickup and drop services for Pune and Mumbai Airports.',
      icon: <Car size={30} />,
    },
    {
      title: 'Outstation Trip',
      desc: 'Plan your weekend getaways to Lonavala, Mahabaleshwar, or Nashik with ease.',
      icon: <Airplay size={30} />,
    },
    {
      title: 'Corporate Travel',
      desc: 'Dedicated enterprise solutions for employee transport and client delegates.',
      icon: <Users size={30} />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-orange-500 uppercase tracking-[3px] mb-4">
            Our Services
          </h2>

          <h3 className="text-4xl md:text-5xl font-extrabold text-black mb-6 leading-tight">
            Premium Travel Experience
          </h3>

          <p className="max-w-2xl mx-auto text-gray-500 text-lg">
            We provide high-quality transport solutions with comfort, safety and reliability.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((svc, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -12, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="group p-8 bg-white border border-gray-200 rounded-3xl 
              hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] 
              transition-all duration-300"
            >
              
              {/* Icon */}
              <div className="w-16 h-16 flex items-center justify-center rounded-2xl 
              bg-orange-100 text-orange-500 mb-6 
              group-hover:bg-orange-500 group-hover:text-white 
              transition-all duration-300">
                {svc.icon}
              </div>

              {/* Title */}
              <h4 className="text-xl font-bold text-black mb-4">
                {svc.title}
              </h4>

              {/* Description */}
              <p className="text-gray-500 leading-relaxed">
                {svc.desc}
              </p>

              {/* Bottom Line Effect */}
              <div className="mt-6 h-[2px] w-0 bg-orange-500 group-hover:w-full transition-all duration-300"></div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

const FleetSection = () => {
  const cars: CarItem[] = [
    {
      id: 1,
      name: 'Suzuki Swift Dzire',
      type: 'Sedan',
      price: '₹12/km',
      image: 'https://picsum.photos/seed/dzire/400/250',
      seats: 4,
      features: ['Air Conditioned', 'Bluetooth Audio', 'Carrier Available']
    },
    {
      id: 2,
      name: 'Toyota Innova Crysta',
      type: 'Luxury SUV',
      price: '₹22/km',
      image: 'https://picsum.photos/seed/innova/400/250',
      seats: 7,
      features: ['Premium Interior', 'Charging Points', 'Spacious Legroom']
    },
    {
      id: 3,
      name: 'Maruti Ertiga',
      type: 'MUV',
      price: '₹16/km',
      image: 'https://picsum.photos/seed/ertiga/400/250',
      seats: 6,
      features: ['Fuel Efficient', 'Music System', 'Great for Families']
    },
    {
      id: 4,
      name: 'Tempo Traveller',
      type: 'Mini Bus',
      price: '₹28/km',
      image: 'https://picsum.photos/seed/traveller/400/250',
      seats: 17,
      features: ['Large Group', 'Comfortable Seats', 'Video Screen']
    }
  ];

  return (
    <section id="fleet" className="py-24 bg-gradient-to-b from-black via-[#0b0b0b] to-black">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-orange-500 uppercase tracking-[3px] mb-4">
            Our Fleet
          </h2>

          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Explore Our Premium Cars
          </h3>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            Choose comfort, style and reliability for every journey.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {cars.map((car) => (
            <motion.div
              key={car.id}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="group rounded-3xl overflow-hidden 
              bg-white/5 backdrop-blur-lg 
              border border-white/10 
              hover:border-orange-500/40
              shadow-[0_10px_40px_rgba(0,0,0,0.5)]
              hover:shadow-[0_20px_60px_rgba(255,115,0,0.15)]
              transition-all duration-500"
            >

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={car.image} 
                  alt={car.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Tag */}
                <div className="absolute top-4 right-4 bg-orange-500/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-white shadow">
                  {car.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 text-white">

                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-semibold tracking-wide">
                    {car.name}
                  </h4>
                  <span className="text-orange-400 font-bold">
                    {car.price}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mb-6 text-gray-400 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Users size={16} />
                    {car.seats} Seats
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CreditCard size={16} />
                    Cash/UPI
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {car.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 size={14} className="text-orange-500" />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <motion.a
                  href="#enquiry"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-orange-500 hover:bg-orange-600 
                  text-white py-3 rounded-xl font-semibold text-sm 
                  flex items-center justify-center gap-2 
                  shadow-lg shadow-orange-500/20 
                  transition-all duration-300"
                >
                  Book Now
                  <ChevronRight className="transition-transform group-hover:translate-x-1" />
                </motion.a>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
const EnquirySection = () => {
  const [form, setForm] = useState({
    pickup: "",
    destination: "",
    checkin: "",
    checkout: "",
    time: "",
    carType: "",
    persons: "",
    name: "",
    email: "",
    contact: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    const serviceId = "service_be3p8rh";
    const templateId = "template_nlg4ogq";
    const publicKey = "0TYZZ0VI87aqVywVn";

    // Send EmailJS
    await emailjs.send(
      serviceId,
      templateId,
      {
        pickup: form.pickup,
        destination: form.destination,
        checkin: form.checkin,
        checkout: form.checkout,
        time: form.time,
        carType: form.carType,
        persons: form.persons,
        name: form.name,
        email: form.email,
        contact: form.contact,
      },
      publicKey
    );

    // WhatsApp Message
    const whatsappMessage = `
🚖 New Cab Booking Request

📍 Pickup Point: ${form.pickup}
📍 Destination: ${form.destination}
📅 Trip Start Date: ${form.checkin}
📅 Trip End Date: ${form.checkout}
⏰ Pickup Time: ${form.time}
🚘 Car Type: ${form.carType}
👥 Number of Persons: ${form.persons}
🙍 Name: ${form.name}
📧 Email: ${form.email}
📞 Contact Number: ${form.contact}
    `;

    const whatsappNumber = "919699333322";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");

    alert("Thank you! Your booking request has been sent.");

    setForm({
      pickup: "",
      destination: "",
      checkin: "",
      checkout: "",
      time: "",
      carType: "",
      persons: "",
      name: "",
      email: "",
      contact: "",
    });
  } catch (error) {
    console.error("FAILED...", error);

    // Even if EmailJS fails, still send WhatsApp
    const whatsappMessage = `
🚖 New Cab Booking Request

📍 Pickup Point: ${form.pickup}
📍 Destination: ${form.destination}
📅 Trip Start Date: ${form.checkin}
📅 Trip End Date: ${form.checkout}
⏰ Pickup Time: ${form.time}
🚘 Car Type: ${form.carType}
👥 Number of Persons: ${form.persons}
🙍 Name: ${form.name}
📧 Email: ${form.email}
📞 Contact Number: ${form.contact}
    `;

    const whatsappNumber = "919699333322";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");

    alert("Email failed, but WhatsApp enquiry is ready to send.");
  }
};

  return (
    <section id="enquiry" className="bg-brand-gray py-24 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-brand-dark mb-2">
          Cab Booking Enquiry
        </h2>

        <p className="text-center text-gray-500 mb-10">
          Get a confirmed quote within 15 minutes
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Pick Up Point
            </label>
            <input
              type="text"
              name="pickup"
              placeholder="e.g. Pune Station"
              value={form.pickup}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Destination
            </label>
            <input
              type="text"
              name="destination"
              placeholder="e.g. Mahabaleshwar"
              value={form.destination}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Trip Start Date
            </label>
            <input
              type="date"
              name="checkin"
              value={form.checkin}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Trip End Date
            </label>
            <input
              type="date"
              name="checkout"
              value={form.checkout}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Pickup Time
            </label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Car Type
            </label>
            <select
              name="carType"
              value={form.carType}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            >
              <option value="">Select Car Type</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Luxury SUV">Luxury SUV</option>
              <option value="Tempo Traveller">Tempo Traveller</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Number of Persons
            </label>
            <input
              type="number"
              name="persons"
              placeholder="e.g. 4"
              value={form.persons}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-dark mb-2">
              Contact Number
            </label>
            <input
              type="tel"
              name="contact"
              placeholder="Enter your phone number"
              value={form.contact}
              onChange={handleChange}
              className="w-full bg-gray-50 border-none px-4 py-3 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
              required
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg shadow-brand-primary/20"
            >
              Submit Booking Request
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const points = [
    {
      title: 'Verified Drivers',
      icon: <ShieldCheck size={22} />,
    },
    {
      title: 'Clean & Sanitized',
      icon: <Star size={22} />,
    },
    {
      title: '24/7 Support',
      icon: <Clock size={22} />,
    },
    {
      title: 'Fixed Pricing',
      icon: <CheckCircle2 size={22} />,
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <div className="relative">

            {/* Main Image */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl z-10"
            >
            <img
  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop"
  alt="Premium Car on Road"
  className="w-full aspect-[4/5] object-cover"
/>

              {/* Dark overlay for premium feel */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </motion.div>

            {/* Orange Glow */}
            <div className="absolute -bottom-12 -right-12 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>

            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute top-16 -left-8 bg-white shadow-2xl rounded-2xl px-6 py-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center">
                <ShieldCheck size={22} />
              </div>

              <div>
                <div className="font-bold text-black">100% Reliable</div>
                <div className="text-xs text-gray-500">Trusted Service</div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <div>

            {/* Heading */}
            <h2 className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-3">
              Why Choose Us
            </h2>

            <h3 className="text-4xl md:text-5xl font-bold text-black leading-tight mb-6">
              Premium rides with <br /> complete peace of mind
            </h3>

            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              We combine safety, comfort, and professionalism to deliver a smooth
              and reliable travel experience every time you ride with us.
            </p>

            {/* Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-white border border-gray-200 hover:border-orange-400/30 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-11 h-11 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center">
                    {point.icon}
                  </div>

                  <span className="font-semibold text-black">
                    {point.title}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA BOX */}
            <div className="mt-12 relative overflow-hidden rounded-3xl bg-black text-white p-8 shadow-2xl">

              {/* Glow Effect */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/30 blur-3xl"></div>

              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-2">
                  Need a custom quote?
                </h4>

                <p className="text-gray-400 mb-6">
                  Talk to our expert for best deals and group bookings.
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Phone size={24} />
                  </div>

                  <div>
                    <div className="text-sm text-gray-400 uppercase font-semibold">
                      Call Anytime
                    </div>
                    <div className="text-xl font-bold">
                      +91 9699333322
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const handleWhatsAppSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
    const pickupDate = (form.elements.namedItem("pickupDate") as HTMLInputElement).value;
    const vehicle = (form.elements.namedItem("vehicle") as HTMLSelectElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const whatsappMessage = `
🚖 New Car Rental Inquiry

👤 Full Name: ${name}
📞 Phone Number: ${phone}
📅 Pickup Date: ${pickupDate}
🚘 Vehicle Type: ${vehicle}
📝 Message: ${message}
    `;

    const whatsappURL = `https://wa.me/919699333322?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="rounded-[40px] overflow-hidden shadow-2xl border border-gray-200 bg-white">

          <div className="grid lg:grid-cols-5">

            {/* LEFT SIDE */}
            <div className="lg:col-span-2 bg-black text-white p-12 relative overflow-hidden">

              {/* Orange glow */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/20 blur-3xl"></div>

              <div className="relative z-10 flex flex-col h-full">

                <h3 className="text-3xl font-bold mb-6">
                  Let’s Plan Your Ride
                </h3>

                <p className="text-gray-400 mb-10">
                  Get quick responses and best prices for your travel needs.
                </p>

                <div className="space-y-8 flex-grow">

                  {/* Phone */}
                  <div className="flex items-center gap-5 group">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition">
                      <Phone size={22} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Phone</div>
                      <div className="font-semibold">+91 96993 33322</div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-5 group">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition">
                      <Mail size={22} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Email</div>
                      <div className="font-semibold">
                        booking@mahakalcarrental.in
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-5 group">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Location</div>
                      <div className="font-semibold">
                        Pune Station, Pune
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom text */}
                <div className="mt-10 text-sm text-gray-500">
                  Available 24/7 for bookings & support
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-3 p-12 lg:p-16">

              <form onSubmit={handleWhatsAppSubmit} className="space-y-6">

                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <input
                    name="name"
                    type="text"
                    placeholder="Full Name"
                    className="input-style"
                    required
                  />
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    className="input-style"
                    required
                  />
                </div>

                {/* Row 2 */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <input
                    name="pickupDate"
                    type="date"
                    className="input-style"
                    required
                  />
                  <select
                    name="vehicle"
                    className="input-style"
                    required
                  >
                    <option value="">Select Vehicle</option>
                    <option>Sedan</option>
                    <option>Luxury SUV</option>
                    <option>MUV / Ertiga</option>
                    <option>Tempo Traveller</option>
                  </select>
                </div>

                {/* Message */}
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us your trip details..."
                  className="input-style"
                ></textarea>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2"
                >
                  Send Inquiry
                  <ChevronRight />
                </button>

              </form>
            </div>
          </div>

          {/* MAP */}
          <div className="p-6 pt-0">
            <iframe
              title="Location"
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.946294773325!2d73.797737!3d18.5971735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9dd9991e0a1%3A0xd20bead892ea120a!2sask%20car%20rental%20services!5e0!3m2!1sen!2sin!4v1695555555555!5m2!1sen!2sin"
              className="w-full h-[400px] rounded-3xl border border-gray-200"
              loading="lazy"
            ></iframe>
          </div>

          <FloatingButtons />
        </div>
      </div>
    </section>
  );
};
const Testimonials = () => {
  return (
     <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-sm text-orange-500 font-semibold uppercase mb-3">
          Testimonials
        </h2>

        <h3 className="text-4xl font-bold mb-12">
          What Our Customers Say
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              name: "Rahul Sharma",
              text: "Amazing service! Clean car and very professional driver.",
            },
            {
              name: "Priya Mehta",
              text: "Best cab service in Pune. Always on time and affordable.",
            },
            {
              name: "Amit Patil",
              text: "Smooth booking and great experience for outstation trip.",
            },
          ].map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg">
              <p className="text-gray-600 mb-6">"{t.text}"</p>
              <h4 className="font-semibold text-black">{t.name}</h4>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-20 pb-10 px-6 relative overflow-hidden">

      {/* ORANGE GLOW */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* 🔥 TOP CTA SECTION */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-3xl p-10 mb-16 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">

          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Ready to Book Your Ride?
            </h3>
            <p className="text-white/90">
              Get instant confirmation for your next trip.
            </p>
          </div>

          <a
            href="tel:+919699333322"
            className="bg-black hover:bg-gray-900 px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg"
          >
            <Phone size={20} />
            Call Now
          </a>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              Mahakal Travels
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Premium cab services across Pune & beyond. Reliable, safe and comfortable rides for every journey.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6">
              <a href="https://facebook.com" target="_blank" className="social-icon">
                <FaFacebookF />
              </a>

              <a href="https://instagram.com" target="_blank" className="social-icon">
                <FaInstagram />
              </a>

              <a href="https://youtube.com" target="_blank" className="social-icon">
                <FaYoutube />
              </a>

              <a href="https://linkedin.com" target="_blank" className="social-icon">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {[
                ["Home", "#"],
                ["About", "#About"],
                ["Services", "#services"],
                ["Fleet", "#fleet"],
                ["Enquiry", "#enquiry"],
                ["Why Us", "#why-us"],
                ["Contact", "#contact"],
              ].map(([name, link], i) => (
                <li key={i}>
                  <a href={link} className="footer-link hover:pl-1">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Services
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>🚖 Cab Booking</li>
              <li>✈️ Airport Transfer</li>
              <li>👨‍💼 Corporate Travel</li>
              <li>🚌 Group Tours</li>
              <li>🛣️ Outstation Trips</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Contact Info
            </h4>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-orange-500 mt-1" />
                <span>Pune, Maharashtra</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-orange-500" />
                <a href="tel:+919699333322" className="hover:text-orange-400">
                  +91 9699333322
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-orange-500" />
                <a href="mailto:mahakaltours@gmail.com" className="hover:text-orange-400">
                  mahakaltours@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="mt-16 border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} Mahakal Travels. All rights reserved.
          </p>

          <p className="mt-2 md:mt-0">
            Designed with ❤️ for premium travel experience
          </p>
        </div>

      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="relative bg-white text-black overflow-x-hidden">

      {/* GLOBAL BACKGROUND GLOW (premium touch) */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-orange-500/10 blur-3xl"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-orange-500/10 blur-3xl"></div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <ServicesSection />
        <FleetSection />
        <WhyUs />
        <EnquirySection />
        <ContactForm />
       <Testimonials />
        <Footer />
      </div>

      {/* FLOATING CALL BUTTON (Premium Version) */}
      <div className="fixed bottom-24 right-6 z-50 md:hidden">
        <a
          href="tel:+919699333322"
          className="group relative w-16 h-16 rounded-full flex items-center justify-center bg-orange-500 text-white shadow-2xl transition-all duration-300 hover:scale-110"
        >
          {/* Pulse Effect */}
          <span className="absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75 animate-ping"></span>

          {/* Icon */}
          <Phone size={26} className="relative z-10" />
        </a>
      </div>

    </div>
  );
}