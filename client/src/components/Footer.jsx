import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative top-[35rem] font-bebas text-gray-400 overflow-hidden">
      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0f0f0f] to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-4 gap-12 border-b border-gray-700 pb-16">

          {/* BRAND */}
          <div>
            <h2 className="text-4xl text-white font-bebas tracking-widest">
              SUPER CAR 2KTEAM
            </h2>

            <p className="mt-4 text-sm leading-relaxed">
              Discover the world of ultimate supercars where speed, technology, and prestige converge.
            </p>

            {/* social */}
            <div className="flex gap-4 mt-6">

              <a className="footer-icon">
                <FaFacebookF />
              </a>

              <a className="footer-icon">
                <FaInstagram />
              </a>

              <a className="footer-icon">
                <FaYoutube />
              </a>

            </div>

          </div>

          {/* LINKS */}
          <div>
            <h3 className="footer-title">Navigation</h3>

            <ul className="space-y-3">

              <li><a className="footer-link" href="/super-car-k/">Home</a></li>
              <li><a className="footer-link" href="/super-car-k/about">About</a></li>
              <li><a className="footer-link" href="/super-car-k/store">Store</a></li>
              <li><a className="footer-link" href="/super-car-k/contact">Contact</a></li>

            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="footer-title">Contact</h3>

            <ul className="space-y-4 text-sm">

              <li className="flex gap-3 items-center">
                <FaMapMarkerAlt className="text-red-500" />
                Can Tho, Viet Nam
              </li>

              <li className="flex gap-3 items-center">
                <FaPhone className="text-red-500" />
                +84 999 999 999
              </li>

              <li className="flex gap-3 items-center">
                <FaEnvelope className="text-red-500" />
                supercar.2kteam@gmail.com
              </li>

            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="footer-title">Newsletter</h3>

            <p className="text-sm mb-4">
              Get the latest news about our supercars.
            </p>

            <div className="flex">

              <input
                className="bg-[#111] border border-gray-700 px-3 py-2 text-sm outline-none w-full"
                placeholder="Email..."
              />

              <button className="bg-red-600 px-4 hover:bg-red-700 transition">
                Subscribe
              </button>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-sm text-gray-500">

          <p>© 2026 SuperCar 2KTEAM. All rights reserved.</p>

          <div className="flex gap-6 mt-3 md:mt-0 cursor-default">

            <a className="footer-link">Privacy</a>
            <a className="footer-link">Terms</a>
            <a className="footer-link">Support</a>

          </div>

        </div>

      </div>

    </footer>
  );
}