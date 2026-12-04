"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Send,
  ShieldCheck,
  CheckCircle2,
  ArrowUp,
} from "lucide-react";

const exploreLinks = [
  { name: "Home", href: "/" },
  { name: "Popular Destinations", href: "/#destinations" },
  { name: "55 Districts Map", href: "/#mp-map" },
  { name: "Book Taxi & Traveller", href: "/#ride" },
  { name: "Tour Packages", href: "/#packages" },
  { name: "Search & Book Trip", href: "/#booking" },
];

const topCircuits = [
  { name: "Ujjain & Omkareshwar Jyotirlinga", href: "/districts/ujjain" },
  { name: "Khajuraho & Orchha Heritage", href: "/districts/chhatarpur" },
  { name: "Pachmarhi — Queen of Satpura", href: "/districts/narmadapuram" },
  { name: "Kanha & Bandhavgarh Safari", href: "/districts/mandla" },
  { name: "Bhopal, Sanchi & Bhimbetka", href: "/districts/bhopal" },
  { name: "Mandu & Maheshwar Fort Trail", href: "/districts/dhar" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    // Node.js backend endpoint connect karne ke liye:
    // await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/newsletter`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email }),
    // });

    setSubmitted(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#F4EFE6] border-t border-[#E2D6BE] text-[#1E1A16]">
      {/* Top Travel Updates & Offers Bar */}
      <div className="bg-[#FAF6EE] border-b border-[#E5DAC2]">
        <div className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:items-center lg:justify-between gap-6 px-4 py-8 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7B2F]">
              Curated Madhya Pradesh Journeys
            </span>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#1E1A16]">
              Get Seasonal Tour Packages &amp; Custom Itinerary Deals
            </h3>
          </div>

          {submitted ? (
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#D8C59B] bg-white px-4 py-3 text-sm font-medium text-[#1E1A16] shadow-2xs">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9E7B2F]" />
              Subscribed! Humari MP Travel team jald hi best offers bhejegi.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 rounded-xl border border-[#D8CCB4] bg-white px-4 py-2.5 text-sm text-[#1E1A16] placeholder:text-stone-400 outline-none focus:border-[#9E7B2F] transition"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9E7B2F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#876722] transition cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Socials */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <svg
                viewBox="0 0 48 40"
                className="h-9 w-11 text-[#9E7B2F]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M4 36h40M8 36V22l6-4 6 4v14M26 36V20l7-5 7 5v16" />
                <path d="M14 18v-5l4-4 4 4v5M33 15V9l3-3 3 3v6" />
                <path d="M12 36v-6a2 2 0 0 1 4 0v6M31 36v-7a2 2 0 0 1 4 0v7" />
              </svg>
              <div>
                <span className="block font-serif text-2xl font-bold leading-none tracking-tight text-[#1E1A16]">
                  MP Travel
                </span>
                <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#7A6A53]">
                  Explore Madhya Pradesh
                </span>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[#4E453D] max-w-sm">
              Explore the Heart of India with verified taxis, tempo travellers, luxury coaches, and curated heritage &amp; wildlife tours across all 55 districts of Madhya Pradesh.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D8C59B] bg-[#FAF6EE] px-3.5 py-1.5 text-xs font-medium text-[#5C4418]">
              <ShieldCheck className="h-4 w-4 text-[#9E7B2F]" />
              Verified Operators &amp; 24×7 On-Trip Support
            </div>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {[
                {
                  name: "Instagram",
                  href: "https://instagram.com",
                  path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z",
                },
                {
                  name: "Facebook",
                  href: "https://facebook.com",
                  path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z",
                },
                {
                  name: "YouTube",
                  href: "https://youtube.com",
                  path: "M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.15V8.85L15.5 12 10 15.15Z",
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8CCB4] bg-white text-[#4E453D] hover:border-[#9E7B2F] hover:bg-[#9E7B2F] hover:text-white transition"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base font-bold text-[#1E1A16]">
              Explore
            </h4>
            <div className="mt-1.5 h-[2px] w-8 bg-[#9E7B2F]" />
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm text-[#4E453D] hover:text-[#9E7B2F] transition"
                  >
                    <ArrowRight className="h-3 w-3 text-[#9E7B2F]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular MP Circuits */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-base font-bold text-[#1E1A16]">
              Popular MP Circuits
            </h4>
            <div className="mt-1.5 h-[2px] w-8 bg-[#9E7B2F]" />
            <ul className="mt-4 space-y-2.5">
              {topCircuits.map((circuit) => (
                <li key={circuit.name}>
                  <Link
                    href={circuit.href}
                    className="inline-flex items-center gap-1.5 text-sm text-[#4E453D] hover:text-[#9E7B2F] transition"
                  >
                    <ArrowRight className="h-3 w-3 shrink-0 text-[#9E7B2F]" />
                    <span className="line-clamp-1">{circuit.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Bhopal Head Office */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-base font-bold text-[#1E1A16]">
              Contact &amp; Helpdesk
            </h4>
            <div className="mt-1.5 h-[2px] w-8 bg-[#9E7B2F]" />
            <ul className="mt-4 space-y-3 text-sm text-[#4E453D]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#9E7B2F] mt-1" />
                <span>Zone-II, MP Nagar, Bhopal, Madhya Pradesh 462011</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#9E7B2F]" />
                <a
                  href="tel:+917554001234"
                  className="font-medium hover:text-[#9E7B2F] transition"
                >
                  +91 755-400-1234 (24×7 Support)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#9E7B2F]" />
                <a
                  href="mailto:bookings@mptravel.in"
                  className="hover:text-[#9E7B2F] transition"
                >
                  bookings@mptravel.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Back-to-Top Bar */}
      <div className="border-t border-[#E2D6BE] bg-[#ECE4D4]/75">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 px-4 py-4 text-xs text-[#5C5146] sm:px-6 lg:px-8">
          <p>
            &copy; 2026 <strong className="text-[#1E1A16]">MP Travel</strong>. All rights reserved. Heart of India Tourism.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#9E7B2F] transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#9E7B2F] transition">
              Terms &amp; Conditions
            </Link>
            <Link href="/cancellation-policy" className="hover:text-[#9E7B2F] transition">
              Cancellation Policy
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-full border border-[#D8CCB4] bg-white px-3 py-1 font-semibold text-[#1E1A16] hover:bg-[#9E7B2F] hover:text-white transition cursor-pointer"
            >
              Top <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}