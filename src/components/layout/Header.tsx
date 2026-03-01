"use client";

import { useState } from "react";
import Container from "../ui/Container";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
      <Container className="flex items-center justify-between py-[10px]">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-[47px] w-[45.5px] items-center justify-center rounded-lg bg-[#3171DE] text-sm font-bold text-white">
            TS
          </div>
        </div>

        {/* Nav Pill - Desktop */}
        <nav aria-label="Main navigation" className="hidden rounded-[50px] bg-[#F7F7FD] px-10 py-3 lg:flex lg:items-center lg:gap-[74px]">
          <a href="#" aria-current="page" className="text-base font-semibold text-[#3056D3]">
            Home
          </a>
          <a href="#about" className="text-base font-medium text-[#3D3D3D] hover:text-[#3056D3] transition-colors">
            About us
          </a>
          <a href="#services" className="text-base font-medium text-[#3D3D3D] hover:text-[#3056D3] transition-colors">
            Services
          </a>
          <a href="#contact" className="text-base font-medium text-[#3D3D3D] hover:text-[#3056D3] transition-colors">
            Contact Us
          </a>
        </nav>

        {/* Right controls */}
        <div className="hidden items-center gap-4 lg:flex">
          <button className="flex items-center gap-2 rounded-[50px] bg-white px-5 py-3 text-sm font-normal text-[#424242] shadow-sm border border-gray-100" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
            Dropdown btn
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#424242" strokeWidth="1.5">
              <path d="M3 4.5L6 7.5L9 4.5" />
            </svg>
          </button>
          <a
            href="#contact"
            className="rounded-[50px] bg-[#3171DE] px-[25px] py-[18px] text-base font-medium text-white transition-colors hover:bg-[#2860c2]"
          >
            Schedule a Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3D3D3D" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            <a href="#" aria-current="page" className="text-base font-semibold text-[#3056D3]" onClick={() => setMobileOpen(false)}>Home</a>
            <a href="#about" className="text-base font-medium text-[#3D3D3D]" onClick={() => setMobileOpen(false)}>About us</a>
            <a href="#services" className="text-base font-medium text-[#3D3D3D]" onClick={() => setMobileOpen(false)}>Services</a>
            <a href="#contact" className="text-base font-medium text-[#3D3D3D]" onClick={() => setMobileOpen(false)}>Contact Us</a>
            <a
              href="#contact"
              className="mt-2 inline-block rounded-[50px] bg-[#3171DE] px-[25px] py-[18px] text-center text-base font-medium text-white"
              onClick={() => setMobileOpen(false)}
            >
              Schedule a Call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
