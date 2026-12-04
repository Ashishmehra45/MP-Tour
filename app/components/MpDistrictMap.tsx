"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { mpDistricts, DistrictInfo } from "../data/mpDistricts";
import { MapPin, Search, ArrowRight, Compass } from "lucide-react";

const regions = [
  "All",
  "Bhopal",
  "Malwa",
  "Bundelkhand",
  "Mahakoshal",
  "Baghelkhand",
  "Chambal",
  "Nimar",
] as const;

// Coordinates calibrated to match your MP Map image boundaries
function getMapPosition(lat: number, lon: number) {
  const left = ((lon - 73.9) / (82.9 - 73.9)) * 94 + 3;
  const top = ((26.9 - lat) / (26.9 - 21.1)) * 92 + 4;
  return { left: `${left}%`, top: `${top}%` };
}

export default function MpDistrictMap() {
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState<DistrictInfo | null>(
    mpDistricts.find((d) => d.slug === "bhopal") || null
  );

  const filtered = useMemo(() => {
    return mpDistricts.filter((d) => {
      const matchRegion =
        selectedRegion === "All" || d.region === selectedRegion;
      const matchSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.heritage.toLowerCase().includes(search.toLowerCase());
      return matchRegion && matchSearch;
    });
  }, [selectedRegion, search]);

  return (
    <section
      id="mp-map"
      className="bg-[#FDFBF7] border-t border-[#E7DEC8] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A6115]">
              <Compass className="h-4 w-4 text-[#B88C3B]" /> Interactive Heritage Map
            </span>
            <div className="mt-1.5 flex items-center gap-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1E1E]">
                Explore All 55 Districts of Madhya Pradesh
              </h2>
              <span className="hidden lg:inline-block h-[2px] w-16 bg-[#D8B467]" />
            </div>
            <p className="mt-1 text-sm text-stone-600">
              Kisi bhi district par click karein uski heritage sites, temples aur tour packages dekhne ke liye.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search district or heritage..."
              className="w-full rounded-xl border border-[#E5DAC2] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#1E1E1E] placeholder:text-stone-400 outline-none focus:border-[#CCA14B] focus:ring-2 focus:ring-[#CCA14B]/20 transition"
            />
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
          {regions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setSelectedRegion(region)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedRegion === region
                  ? "bg-gradient-to-r from-[#E6C57A] to-[#CCA14B] text-[#1E1E1E] shadow-xs"
                  : "bg-white text-stone-700 border border-[#E5DAC2] hover:border-[#CCA14B] hover:text-[#6E4D12]"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Map + Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Clean White Map Card */}
          <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E7DEC8] p-4 sm:p-6 shadow-xs">
            <div className="relative w-full max-w-[640px] aspect-[4/3] mx-auto select-none">
              <Image
                src="/images/mp-map.jpg"
                alt="Madhya Pradesh 55 Districts Map"
                fill
                unoptimized
                priority
                className="object-contain mix-blend-multiply pointer-events-none"
              />

              {/* Clickable District Pins */}
              {mpDistricts.map((district) => {
                const pos = getMapPosition(district.lat, district.lon);
                const isVisible = filtered.some((f) => f.slug === district.slug);
                const isHovered = hovered?.slug === district.slug;

                return (
                  <button
                    key={district.slug}
                    type="button"
                    onMouseEnter={() => setHovered(district)}
                    onFocus={() => setHovered(district)}
                    onClick={() => router.push(`/districts/${district.slug}`)}
                    style={{ left: pos.left, top: pos.top }}
                    aria-label={`Explore ${district.name}`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
                      isVisible
                        ? "opacity-100 z-10"
                        : "opacity-15 pointer-events-none"
                    } ${isHovered ? "z-30 scale-125" : "hover:z-20"}`}
                  >
                    <span
                      className={`block h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full border-2 border-white shadow-sm transition ${
                        isHovered
                          ? "bg-[#CCA14B] ring-4 ring-[#CCA14B]/30"
                          : "bg-[#1E1E1E] hover:bg-[#B88C3B]"
                      }`}
                    />

                    {isHovered && (
                      <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-lg bg-[#1E1E1E] px-2.5 py-1 text-[11px] font-semibold text-[#F3D89B] shadow-md">
                        {district.name}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 pt-3 border-t border-[#F4EFE6] text-xs text-stone-500 text-center">
              Showing {filtered.length} of 55 districts &bull; Hover to preview, click any pin to open district heritage page
            </p>
          </div>

          {/* Right: Active Preview Card + District List */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {hovered && (
              <div className="rounded-2xl bg-[#F4EFE6] p-6 shadow-xs border border-[#E7DEC8]">
                <span className="inline-block rounded-full bg-white border border-[#E5DAC2] px-3 py-1 text-[11px] font-semibold text-[#6E4D12]">
                  {hovered.region} Region
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-[#1E1E1E]">
                  {hovered.name}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-sm text-stone-700 leading-relaxed">
                  <MapPin className="h-4 w-4 shrink-0 text-[#B88C3B] mt-0.5" />
                  <span>{hovered.heritage}</span>
                </p>
                <button
                  type="button"
                  onClick={() => router.push(`/districts/${hovered.slug}`)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E6C57A] to-[#CCA14B] px-4 py-2.5 text-xs font-bold text-[#1E1E1E] shadow-xs hover:brightness-105 transition"
                >
                  Explore {hovered.name} Heritage{" "}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* District List */}
            <div className="rounded-2xl bg-white border border-[#E7DEC8] p-4 shadow-xs">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
                All Districts ({filtered.length})
              </h4>
              <div className="grid grid-cols-2 gap-1.5 max-h-[280px] overflow-y-auto pr-1 auto-rows-max content-start">
                {filtered.map((d) => (
                  <button
                    key={d.slug}
                    type="button"
                    onMouseEnter={() => setHovered(d)}
                    onClick={() => router.push(`/districts/${d.slug}`)}
                    className={`h-auto text-left rounded-lg px-3 py-2 text-xs font-medium leading-snug transition truncate ${
                      hovered?.slug === d.slug
                        ? "bg-[#F4EFE6] text-[#6E4D12] font-semibold border border-[#D8B467]/60"
                        : "text-stone-700 hover:bg-[#FDFBF7]"
                    }`}
                  >
                    {d.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}