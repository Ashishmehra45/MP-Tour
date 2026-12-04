import Link from "next/link";
import { notFound } from "next/navigation";
import { mpDistricts } from "../../data/mpDistricts";
import { ArrowLeft, MapPin, Car, Compass } from "lucide-react";

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const district = mpDistricts.find((d) => d.slug === slug);

  if (!district) return notFound();

  return (
    <main className="min-h-screen bg-[#FDFBF7] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/#mp-map"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A6115] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to MP 55-District Map
        </Link>

        <div className="mt-6 rounded-2xl bg-[#1E1711] p-8 text-white shadow-xl">
          <span className="inline-block rounded-full bg-[#D8B467]/20 px-3 py-1 text-xs font-semibold text-[#F3D89B]">
            {district.region} Region &bull; Madhya Pradesh
          </span>
          <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold">
            {district.name}
          </h1>
          <p className="mt-3 flex items-center gap-2 text-base text-[#F3D89B]">
            <MapPin className="h-5 w-5" /> Top Heritage &amp; Attractions: {district.heritage}
          </p>
        </div>

        {/* Ready for Node.js Backend Data */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white border border-[#E5DAC2] p-6">
            <Compass className="h-6 w-6 text-[#B88C3B]" />
            <h2 className="mt-3 font-serif text-xl font-bold">Heritage &amp; Sightseeing</h2>
            <p className="mt-2 text-sm text-gray-600">
              Yahan tumhare Node.js API (<code>/api/districts/{district.slug}</code>) se{" "}
              {district.name} ke temples, forts, timings aur photo gallery load honge.
            </p>
          </div>

          <div className="rounded-2xl bg-[#F4EFE6] border border-[#E5DAC2] p-6">
            <Car className="h-6 w-6 text-[#B88C3B]" />
            <h2 className="mt-3 font-serif text-xl font-bold">Book Taxi / Tour to {district.name}</h2>
            <p className="mt-2 text-sm text-gray-600">
              Verified drivers, tempo travellers aur custom tour packages available hain.
            </p>
            <Link
              href="/#booking"
              className="mt-4 inline-block rounded-full bg-[#D8B467] px-5 py-2 text-xs font-bold text-[#1E1E1E]"
            >
              Book Transport Now
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}