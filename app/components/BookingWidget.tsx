"use client";

import { useState } from "react";
import {
  Car,
  Briefcase,
  Route,
  Building2,
  MapPin,
  ArrowLeftRight,
  Calendar,
  Users,
  Bus,
} from "lucide-react";

const tabs = [
  { id: "transport", label: "Book Transport", icon: Car },
  { id: "package", label: "Tour Package", icon: Briefcase },
  { id: "planner", label: "Trip Planner", icon: Route },
  { id: "hotel", label: "Hotel Only", icon: Building2 },
];

const mpCities = ["Bhopal", "Indore", "Ujjain", "Pachmarhi", "Khajuraho", "Jabalpur", "Gwalior", "Mandu"];

export default function BookingWidget() {
  const [activeTab, setActiveTab] = useState("transport");
  const [fromCity, setFromCity] = useState("Bhopal");
  const [toCity, setToCity] = useState("Pachmarhi");
  const [travelDate, setTravelDate] = useState("2026-11-20");
  const [returnDate, setReturnDate] = useState("2026-11-23");
  const [travellers, setTravellers] = useState("8 Members");
  const [vehicle, setVehicle] = useState("Traveller (12-17 Seater)");

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Node.js backend call example:
    // router.push(`/search?tab=${activeTab}&from=${fromCity}&to=${toCity}...`)
    console.log({ activeTab, fromCity, toCity, travelDate, returnDate, travellers, vehicle });
  };

  return (
    <div id="booking" className="w-full max-w-6xl mx-auto">
      {/* Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pl-2 sm:pl-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 items-center gap-2 rounded-t-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition ${
                isActive
                  ? "bg-white text-[#1E1E1E] shadow-sm"
                  : "bg-[#241B15]/75 text-white/85 hover:bg-[#241B15]/95 backdrop-blur-sm"
              }`}
            >
              <Icon className="h-4 w-4 text-[#B88C3B]" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main White Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl rounded-tl-none bg-white p-3 sm:p-4 shadow-2xl border border-black/5"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
          {/* From & To with Swap */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2 lg:col-span-4">
            <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3 py-2.5 focus-within:border-[#CCA14B]">
              <MapPin className="h-4 w-4 shrink-0 text-gray-400" />
              <div className="w-full">
                <label className="block text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  From
                </label>
                <select
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-gray-900 outline-none"
                >
                  {mpCities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap Cities"
              className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm hover:border-[#CCA14B] hover:text-[#B88C3B] transition"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3 py-2.5 sm:pl-5 focus-within:border-[#CCA14B]">
              <MapPin className="h-4 w-4 shrink-0 text-gray-400" />
              <div className="w-full">
                <label className="block text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  To
                </label>
                <select
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-gray-900 outline-none"
                >
                  {mpCities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-2 lg:col-span-3">
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 focus-within:border-[#CCA14B]">
              <Calendar className="h-4 w-4 shrink-0 text-gray-400" />
              <div className="w-full min-w-0">
                <label className="block text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Travel Date
                </label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-gray-900 outline-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 focus-within:border-[#CCA14B]">
              <Calendar className="h-4 w-4 shrink-0 text-gray-400" />
              <div className="w-full min-w-0">
                <label className="block text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Return Date
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-gray-900 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Travellers & Vehicle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:col-span-3">
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5">
              <Users className="h-4 w-4 shrink-0 text-gray-400" />
              <div className="w-full">
                <label className="block text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Travellers
                </label>
                <select
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-gray-900 outline-none"
                >
                  <option>1–4 Members</option>
                  <option>5–7 Members</option>
                  <option>8 Members</option>
                  <option>12–17 Members</option>
                  <option>20+ Members</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5">
              <Bus className="h-4 w-4 shrink-0 text-gray-400" />
              <div className="w-full">
                <label className="block text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Vehicle
                </label>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-gray-900 outline-none truncate"
                >
                  <option>Car / Taxi (1-4 Seater)</option>
                  <option>SUV (4-7 Seater)</option>
                  <option>Traveller (12-17 Seater)</option>
                  <option>Bus (27-50 Seater)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full h-full min-h-[52px] rounded-xl bg-gradient-to-r from-[#DFBC70] to-[#C29642] px-4 py-3 text-sm font-bold text-[#1E1E1E] shadow-md hover:brightness-105 active:scale-[0.99] transition"
            >
              Search Vehicles
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}