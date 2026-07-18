import { getPromoters } from "@/lib/data";
import Image from "next/image";
import { User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the Ex-Captains and Chief Engineers behind North Maritime, and learn how we prepare Merchant Navy aspirants for IMU CET and sponsorship interviews.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const promoters = await getPromoters();

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">About North Maritime</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            North Maritime was established with a singular mission: to provide the highest quality maritime education
            and mentorship in India. We bridge the gap between aspiring candidates and their dream careers in the Merchant Navy.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "#f0f4ff" }}>
              <span className="text-2xl">🎯</span>
            </div>
            <h2 className="text-2xl font-black text-brand-950 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To be the globally recognized center of excellence for maritime preparation, setting the benchmark
              for quality, discipline, and success rates in the industry.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "#fefce8" }}>
              <span className="text-2xl">⚓</span>
            </div>
            <h2 className="text-2xl font-black text-brand-950 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To empower students from all backgrounds with the knowledge, physical fitness, and interview skills
              required to secure sponsorships with top-tier international shipping companies.
            </p>
          </div>
        </div>

        {/* Promoters Section */}
        <div>
          <div className="text-center mb-12">
            <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">The Team</p>
            <h2 className="text-3xl md:text-4xl font-black text-brand-950 mb-4">Our Promoters</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the experienced mariners who guide our institution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {promoters.length === 0 ? (
              <div className="col-span-full text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                <User size={48} className="text-gray-300 mx-auto mb-4" />
                <p className="text-gray-400 text-lg font-medium">Our team profiles are coming soon!</p>
              </div>
            ) : (
              promoters.map((promoter) => (
                <div key={promoter.id} className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 hover:-translate-y-2 transition-transform duration-300">
                  <div className="h-64 relative w-full flex items-center justify-center" style={{ background: "#f0f4ff" }}>
                    {promoter.imageUrl ? (
                      <Image src={promoter.imageUrl} alt={promoter.name} fill className="object-cover" unoptimized />
                    ) : (
                      <User size={64} className="text-brand-300" />
                    )}
                  </div>
                  <div className="p-8 text-center">
                    <h3 className="text-xl font-black text-brand-950 mb-1">{promoter.name}</h3>
                    <p className="text-yellow-600 font-bold text-sm mb-4">{promoter.designation}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{promoter.bio}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
