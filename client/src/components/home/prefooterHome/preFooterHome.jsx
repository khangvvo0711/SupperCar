import React from "react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

export default function PreFooterHome() {
  return (
    <section className="relative w-full bg-[#171717] py-24 top-[35rem] px-6 md:px-20 overflow-hidden">

      {/* glow background */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-red-600 opacity-20 blur-[180px]"></div>
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-red-500 opacity-20 blur-[180px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div className="text-center md:text-left">

          <h2 className="text-5xl md:text-6xl font-bebas tracking-widest uppercase bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Feel The Power
          </h2>

          <p className="mt-4 text-gray-400 leading-relaxed max-w-lg">
            Experience the ultimate world of supercars – where speed, technology, and passion converge.
          </p>

          <button className="mt-8 px-8 py-3 rounded-lg bg-red-600 text-white font-semibold uppercase tracking-wide transition hover:scale-105 hover:bg-red-700">
              Book a Test Drive
          </button>

          <div className="flex gap-6 text-2xl text-gray-400 mt-8 justify-center md:justify-start">
            <a href="#" className="hover:text-red-500 hover:scale-125 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-red-500 hover:scale-125 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-red-500 hover:scale-125 transition">
              <FaYoutube />
            </a>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center">

          <img
            src="https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/news/2026/03_12_miura/cover.jpg"
            alt="super car"
            className="w-[820px] object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.8)] transition duration-700"
          />

        </div>

      </div>
    </section>
  );
}