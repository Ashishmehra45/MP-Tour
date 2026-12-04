"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=1920&q=85",
    title: "Khajuraho Temples",
    location: "Chhatarpur • UNESCO Heritage",
  },
  {
    img: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=1920&q=85",
    title: "Mahakaleshwar Jyotirlinga",
    location: "Ujjain • Spiritual Capital",
  },
  {
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=85",
    title: "Pachmarhi Hills",
    location: "Narmadapuram • Queen of Satpura",
  },
  {
    img: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1920&q=85",
    title: "Kanha Tiger Reserve",
    location: "Mandla • Wildlife Safari",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <>
      {/* Full-Bleed Crisp Slides */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-[#1A120B]">
        {slides.map((slide, idx) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.img}
              alt={slide.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Sirf Navbar (top) aur Text (left) ke liye halka gradient — center/right poora clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
      </div>

      {/* Bottom Bar: Location Pill + Slide Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-1.5 text-xs text-white backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-[#E6C57A]" />
          <span className="font-semibold text-[#F3D89B]">
            {slides[current].title}
          </span>
          <span className="hidden sm:inline text-white/80">
            — {slides[current].location}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white hover:bg-[#D8B467] hover:text-[#1E1E1E] transition backdrop-blur-sm"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === current
                    ? "w-6 bg-[#E6C57A]"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white hover:bg-[#D8B467] hover:text-[#1E1E1E] transition backdrop-blur-sm"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}