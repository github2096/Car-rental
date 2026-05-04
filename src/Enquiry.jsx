// src/pages/ContactForm.jsx

import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const Enquiry = () => {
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const serviceId = "service_be3p8rh";
      const templateId = "template_nlg4ogq";
      const publicKey = "0TYZZ0VI87aqVywVn";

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
    <section className="bg-gray-50 py-12 px-4 md:px-10">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg border">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          Cab Booking Form
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div>
            <label className="block font-semibold mb-1">
              Pick Up Point (City)
            </label>
            <input
              type="text"
              name="pickup"
              value={form.pickup}
              onChange={handleChange}
              placeholder="e.g., Pune"
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Destination Point
            </label>
            <input
              type="text"
              name="destination"
              value={form.destination}
              onChange={handleChange}
              placeholder="e.g., Lavasa"
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Trip Start Date
            </label>
            <input
              type="date"
              name="checkin"
              value={form.checkin}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Trip End Date
            </label>
            <input
              type="date"
              name="checkout"
              value={form.checkout}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Pickup Time
            </label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Type of Car
            </label>
            <input
              type="text"
              name="carType"
              value={form.carType}
              onChange={handleChange}
              placeholder="e.g., Tata Zest"
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              No. of Persons
            </label>
            <input
              type="number"
              name="persons"
              value={form.persons}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Contact</label>
            <input
              type="tel"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded focus:outline-indigo-500"
              required
            />
          </div>

          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              Submit Booking
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Enquiry;