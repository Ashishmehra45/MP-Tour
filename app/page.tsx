import Image from "next/image";
import Link from "next/link";
import Navbar from "../app/components/Navbar";
import BookingWidget from "../app/components/BookingWidget";
import HeroSlider from "../app/components/HeroSlider";
import MpDistrictMap from "../app/components/MpDistrictMap";
import {
  ShieldCheck,
  ReceiptIndianRupee,
  Headphones,
  CreditCard,
  Award,
  ArrowRight,
  Clock,
  Moon,
  MapPin,
} from "lucide-react";

const trustFeatures = [
  { icon: ShieldCheck, title: "Verified Drivers", sub: "& Vehicles" },
  { icon: ReceiptIndianRupee, title: "Transparent", sub: "Pricing" },
  { icon: Headphones, title: "24×7", sub: "Customer Support" },
  { icon: CreditCard, title: "Secure Online", sub: "Booking & Payment" },
  { icon: Award, title: "Curated", sub: "MP Tour Packages" },
];

const destinations = [
  {
    name: "Ujjain",
    subtitle: "Mahakaleshwar Jyotirlinga",
    img: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Khajuraho",
    subtitle: "UNESCO World Heritage",
    img: "https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Pachmarhi",
    subtitle: "The Queen of Satpura",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Kanha",
    subtitle: "National Park",
    img: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Mandu",
    subtitle: "City of Joy",
    img: "https://images.unsplash.com/photo-1727854053846-12c3e5902b2b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Bhedaghat",
    subtitle: "Marble Rocks",
    img: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80",
  },
];

const vehicles = [
  {
    name: "Car / Taxi",
    seats: "(1 – 4 Seater)",
    img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "SUV",
    seats: "(4 – 7 Seater)",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Traveller",
    seats: "(9 – 26 Seater)",
    img: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Bus",
    seats: "(27 – 50 Seater)",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
     {/* ================= HERO SECTION (OPEN SLIDES + OVERLAPPING SEARCH) ================= */}
      <section className="relative">
        {/* Top Photo Showcase */}
        <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex flex-col justify-between overflow-hidden pb-24 sm:pb-28">
          <Navbar />

          {/* Hero Heading + Slide Controls */}
          <div className="mx-auto w-full max-w-7xl px-4 pt-32 sm:pt-36 lg:pt-40 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-xl">
                <p className="font-serif italic text-xl sm:text-2xl text-[#F3D89B] drop-shadow">
                  Explore the
                </p>
                <h1 className="mt-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-md">
                  Heart of India
                </h1>
                <p className="mt-3 text-xs sm:text-sm font-medium tracking-wide text-[#F3D89B] drop-shadow">
                  Temples &middot; Heritage &middot; Wildlife &middot; Nature &middot; Culture
                </p>
                <p className="mt-2.5 text-sm sm:text-base text-white/95 leading-relaxed max-w-md drop-shadow">
                  Discover the timeless beauty of Madhya Pradesh with comfortable &amp; reliable travel bookings.
                </p>
              </div>

              {/* Incredible MP Badge */}
              <div className="hidden md:flex flex-col items-center justify-center rounded-full border border-[#E6C57A]/50 bg-black/35 px-6 py-4 text-center backdrop-blur-sm">
                <span className="font-serif text-xs uppercase tracking-widest text-[#F3D89B]">
                  The
                </span>
                <span className="font-serif text-lg font-semibold leading-tight text-white">
                  Incredible
                  <br />
                  Madhya Pradesh
                </span>
              </div>
            </div>

            {/* Background Slides + Bottom Controls */}
            <HeroSlider />
          </div>
        </div>

        {/* Overlapping Booking Widget (Image ko block nahi karega) */}
        <div className="relative z-20 -mt-16 sm:-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BookingWidget />
        </div>

        {/* Clean Trust Features Strip */}
        <div className="mt-8 bg-[#F4EFE6] border-y border-[#E7DEC8]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 sm:grid-cols-3 lg:grid-cols-5 sm:px-6 lg:px-8">
            {trustFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#E5DAC2]">
                    <Icon className="h-4 w-4 text-[#8A6115]" strokeWidth={1.8} />
                  </div>
                  <div className="text-xs leading-snug text-[#1E1E1E]">
                    <p className="font-bold">{item.title}</p>
                    <p className="text-stone-600">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= POPULAR DESTINATIONS ================= */}
      <section id="destinations" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div className="flex items-center gap-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1E1E]">
              Popular Destinations in Madhya Pradesh
            </h2>
            <span className="hidden md:inline-block h-[2px] w-16 bg-[#D8B467]" />
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C4418] border-b border-[#D8B467] pb-0.5 hover:text-[#B88C3B] transition w-fit"
          >
            Explore All Destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {destinations.map((dest) => (
            <Link
              key={dest.name}
              href={`/destinations/${dest.name.toLowerCase()}`}
              className="group relative aspect-[4/3] sm:aspect-[3/3.4] overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition"
            >
              <Image
                src={dest.img}
                alt={dest.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white leading-tight">
                    {dest.name}
                  </h3>
                  <p className="text-[11px] text-white/80 line-clamp-1">
                    {dest.subtitle}
                  </p>
                </div>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#1E1E1E] group-hover:bg-[#E6C57A] transition">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= BOOK YOUR RIDE + FEATURED TOUR ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Left: Book Your Ride */}
          <div
            id="ride"
            className="xl:col-span-7 rounded-2xl bg-[#F4EFE6] p-5 sm:p-6 border border-[#E7DEC8] flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="md:w-44 shrink-0">
                <h2 className="font-serif text-2xl font-bold text-[#1E1E1E]">
                  Book Your Ride
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Choose from a wide range of vehicles as per your group size
                </p>
                <Link
                  href="#booking"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E6C57A] to-[#CCA14B] px-4 py-2 text-xs font-bold text-[#1E1E1E] shadow-sm hover:brightness-105 transition"
                >
                  Book a Vehicle <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* 4 Vehicle Cards */}
              <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                {vehicles.map((v) => (
                  <Link
                    key={v.name}
                    href={`/vehicles?type=${encodeURIComponent(v.name)}`}
                    className="group rounded-xl bg-white p-3 text-center shadow-sm hover:shadow-md border border-black/5 transition"
                  >
                    <div className="relative mx-auto h-16 w-full overflow-hidden rounded-lg">
                      <Image
                        src={v.img}
                        alt={v.name}
                        fill
                        sizes="150px"
                        className="object-cover group-hover:scale-105 transition"
                      />
                    </div>
                    <h3 className="mt-2.5 text-xs sm:text-sm font-bold text-[#1E1E1E]">
                      {v.name}
                    </h3>
                    <p className="text-[11px] text-gray-500">{v.seats}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Featured Tour Package */}
          <div
            id="packages"
            className="xl:col-span-5 relative min-h-[240px] overflow-hidden rounded-2xl shadow-md group"
          >
            <Image
              src="https://plus.unsplash.com/premium_photo-1661930618375-aafabc2bf3e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="MP Heritage Tour"
              fill
              sizes="(max-width: 1280px) 100vw, 40vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />

            <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white">
              <div>
                <span className="inline-block rounded-full bg-black/40 border border-white/20 px-3 py-1 text-[11px] font-medium text-[#F3D89B] backdrop-blur-sm">
                  Featured Tour Package
                </span>
                <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-bold">
                  MP Heritage Tour
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/85">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#E6C57A]" /> 5 Days
                  </span>
                  <span>|</span>
                  <span className="flex items-center gap-1">
                    <Moon className="h-3.5 w-3.5 text-[#E6C57A]" /> 4 Nights
                  </span>
                  <span>|</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#E6C57A]" /> Bhopal &bull; Sanchi &bull; Mandu
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-white/75">From </span>
                  <span className="text-xl font-bold text-[#F3D89B]">₹18,499</span>
                  <span className="text-xs text-white/75"> / person</span>
                </div>
                <Link
                  href="/packages/mp-heritage-tour"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E6C57A] to-[#CCA14B] px-5 py-2.5 text-xs font-bold text-[#1E1E1E] shadow-md hover:brightness-105 transition"
                >
                  View Package <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 55 DISTRICTS INTERACTIVE SVG MAP ================= */}
      <MpDistrictMap />
    </main>
  );
}