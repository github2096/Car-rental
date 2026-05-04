import React from "react";
import { FaWhatsapp, FaPhone } from "react-icons/fa";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918055545485?text=Hi%20Ask%20Car%2C%20I%20want%20to%20book%20a%20cab...."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center"
      >
        <FaWhatsapp size={24} />
      </a>


     
    </div>
  );
};

export default FloatingButtons;
