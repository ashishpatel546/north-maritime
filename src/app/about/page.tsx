import { getPromoters } from "@/lib/data";
import Image from "next/image";
import { User, Compass, Anchor } from "lucide-react";
import type { Metadata } from "next";
import Reveal from "@/components/home/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the Ex-Captains and Chief Engineers behind North Maritime, and learn how we prepare Merchant Navy aspirants for IMU CET and sponsorship interviews.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const promoters = await getPromoters();

  return (
    <div className="min-h-screen bg-paper">

      {/* ── Page header ── */}
      <section className="relative bg-ink-950 pt-36 pb-16 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 85% 110%, rgba(227,179,65,0.12), transparent 70%)",
          }}
        />
        <div className="relative container mx-auto px-6 md:px-12">
          <Reveal>
            <p className="bearing text-brass-400 mb-4">About — Ship&apos;s Company</p>
            <h1 className="nameplate font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5">
              Built by people
              <br />
              who sailed
            </h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl">
              North Maritime was established with a singular mission: to provide the highest
              quality maritime education and mentorship in India — bridging the gap between
              aspiring candidates and their dream careers in the Merchant Navy.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="container mx-auto px-6 md:px-12 py-20">

        {/* ── Vision & Mission ── */}
        <div className="grid md:grid-cols-2 gap-5 mb-24">
          {[
            {
              icon: Compass,
              index: "01",
              title: "Our Vision",
              desc: "To be the globally recognized center of excellence for maritime preparation, setting the benchmark for quality, discipline, and success rates in the industry.",
            },
            {
              icon: Anchor,
              index: "02",
              title: "Our Mission",
              desc: "To empower students from all backgrounds with the knowledge, physical fitness, and interview skills required to secure sponsorships with top-tier international shipping companies.",
            },
          ].map((item, i) => (
            <Reveal
              key={item.index}
              delay={i * 0.1}
              className="bg-white p-8 md:p-10 rounded-2xl ring-1 ring-ink-950/8 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-ink-950 text-brass-400">
                  <item.icon size={26} />
                </div>
                <span className="bearing text-brass-600">{item.index}</span>
              </div>
              <h2 className="nameplate font-bold text-ink-950 text-xl md:text-2xl mb-4">{item.title}</h2>
              <p className="text-mist-600 leading-relaxed">{item.desc}</p>
            </Reveal>
          ))}
        </div>

        {/* ── Promoters ── */}
        <div>
          <Reveal className="max-w-3xl mb-12">
            <p className="bearing text-brass-600 mb-4">The Crew — Command Roster</p>
            <h2 className="nameplate font-bold text-ink-950 text-2xl md:text-4xl leading-tight mb-4">
              Our promoters
            </h2>
            <p className="text-mist-600 text-lg">
              Meet the experienced mariners who guide our institution.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl">
            {promoters.length === 0 ? (
              <div className="col-span-full text-center py-16 bg-white rounded-2xl ring-1 ring-ink-950/8 border border-dashed border-ink-950/15">
                <User size={44} className="text-mist-400 mx-auto mb-4" />
                <p className="text-mist-600 text-lg font-medium">Our team profiles are coming soon.</p>
              </div>
            ) : (
              promoters.map((promoter, i) => (
                <Reveal
                  key={promoter.id}
                  delay={(i % 3) * 0.08}
                  className="bg-white rounded-2xl overflow-hidden ring-1 ring-ink-950/8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="h-64 relative w-full flex items-center justify-center bg-brand-50">
                    {promoter.imageUrl ? (
                      <Image src={promoter.imageUrl} alt={promoter.name} fill className="object-cover" unoptimized />
                    ) : (
                      <User size={64} className="text-brand-300" />
                    )}
                  </div>
                  <div className="p-7">
                    <h3 className="font-bold text-ink-950 text-lg mb-1">{promoter.name}</h3>
                    <p className="bearing text-brass-600 mb-4">{promoter.designation}</p>
                    <p className="text-mist-600 text-sm leading-relaxed">{promoter.bio}</p>
                  </div>
                </Reveal>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
