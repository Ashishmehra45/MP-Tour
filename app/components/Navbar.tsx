"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, User, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", active: true },
  { name: "Explore MP", href: "#destinations", hasDropdown: true },
  { name: "Tour Packages", href: "#packages" },
  { name: "Taxi & Cabs", href: "#ride" },
  { name: "Bus & Traveller", href: "#ride" },
  { name: "Trip Planner", href: "#planner" },
  { name: "About Us", href: "#about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 border-b border-white/15 bg-black/25 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D8B467]/20 border border-[#D8B467]/50 text-[#F1D592] font-serif font-bold text-lg">
            MP
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-bold tracking-wide text-white">
              MP Travel
            </span>
            <span className="block text-[10px] tracking-wider text-[#F1D592]">
              Explore Madhya Pradesh
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                link.active
                  ? "text-white border-b-2 border-[#D8B467] pb-1"
                  : "text-white/85 hover:text-[#F1D592]"
              }`}
            >
              {link.name}
              {link.hasDropdown && <ChevronDown className="h-3.5 w-3.5" />}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            aria-label="Search"
            className="p-2 text-white/85 hover:text-[#F1D592] transition"
          >
            <Search className="h-4 w-4" />
          </button>
          <Link
            href="/login"
            className="flex items-center gap-1.5 rounded-lg border border-white/35 bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/20 transition"
          >
            <User className="h-3.5 w-3.5" />
            Login / Register
          </Link>
          <Link
            href="#booking"
            className="rounded-lg bg-gradient-to-r from-[#E6C57A] to-[#CCA14B] px-4 py-2 text-xs font-semibold text-[#1E1E1E] shadow-md hover:brightness-105 transition"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden rounded-lg p-2 text-white hover:bg-white/10"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1A1410]/95 backdrop-blur-md border-t border-white/10 px-4 pt-3 pb-5 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-white/90 hover:text-[#F1D592] border-b border-white/5"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 rounded-lg border border-white/30 py-2.5 text-sm font-medium text-white"
            >
              <User className="h-4 w-4" /> Login / Register
            </Link>
            <Link
              href="#booking"
              className="flex items-center justify-center rounded-lg bg-[#D8B467] py-2.5 text-sm font-semibold text-[#1E1E1E]"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}