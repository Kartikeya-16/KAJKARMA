"use client";

import { useState } from "react";
import { ContactPopup } from "./contact-popup";

export function ContactSection() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <>
      <section className="w-full py-16 sm:py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <h2
              className="text-[#110B3B] text-[28px] sm:text-[36px] md:text-[48px] lg:text-[56px] leading-[1.2] mb-4"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
              }}
            >
              Ready to Get Started?
            </h2>
            <p
              className="text-[#110B3B]/70 max-w-[500px] text-sm sm:text-base mb-8"
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 300,
              }}
            >
              Have a project in mind? Let's discuss how we can help bring your
              vision to life.
            </p>
            <button
              onClick={() => setIsPopupOpen(true)}
              className="px-8 py-4 rounded-full text-white font-medium hover:opacity-90 transition-opacity"
              style={{
                background: "linear-gradient(135deg, #6450F0 0%, #39208F 100%)",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <ContactPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}
