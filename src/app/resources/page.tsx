import { getResources } from "@/lib/data";
import { Calendar, ExternalLink, FileText, Info } from "lucide-react";
import type { Metadata } from "next";
import DownloadsSection from "@/components/resources/DownloadsSection";
import Reveal from "@/components/home/Reveal";

export type ResourceType = "EXAM" | "INFORMATION" | "OTHERS";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Exam notifications, IMU CET updates, and Merchant Navy information resources curated by North Maritime.",
  alternates: { canonical: "/resources" },
};

export default async function ResourcesPage() {
  const resources = await getResources();

  const getTypeIcon = (type: ResourceType) => {
    switch (type) {
      case "EXAM": return <FileText className="text-brass-400" size={24} />;
      case "INFORMATION": return <Info className="text-brand-300" size={24} />;
      case "OTHERS": return <FileText className="text-mist-400" size={24} />;
    }
  };

  const getTypeStyle = (type: ResourceType) => {
    switch (type) {
      case "EXAM": return "bg-brass-600/10 text-brass-600 border-brass-600/30";
      case "INFORMATION": return "bg-brand-500/10 text-brand-600 border-brand-500/30";
      case "OTHERS": return "bg-ink-950/5 text-mist-600 border-ink-950/15";
    }
  };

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
            <p className="bearing text-brass-400 mb-4">Notices to Mariners</p>
            <h1 className="nameplate font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5">
              Candidate resources
            </h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl">
              Curated exam notifications, IMU CET updates, and preparation material.
              Check back frequently — new mock exams, interview guides, and maritime
              updates are added as they come in.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="container mx-auto px-6 md:px-12 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.length > 0 ? (
            resources.map((resource, i) => (
              <Reveal
                key={resource.id}
                delay={(i % 3) * 0.08}
                className="bg-white p-7 rounded-2xl ring-1 ring-ink-950/8 shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-13 h-13 bg-ink-950 rounded-xl flex items-center justify-center">
                    {getTypeIcon(resource.type)}
                  </div>
                  <span className={`bearing px-3 py-1.5 rounded-full border ${getTypeStyle(resource.type)}`}>
                    {resource.type}
                  </span>
                </div>

                <h3 className="font-bold text-ink-950 text-lg mb-3">{resource.title}</h3>
                <p className="text-mist-600 mb-6 grow line-clamp-3 text-sm leading-relaxed">{resource.description}</p>

                <div className="mt-auto space-y-3">
                  {resource.lastDate && (
                    <div className="flex items-center gap-2 text-sm text-red-700 font-semibold bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
                      <Calendar size={15} />
                      <span>Last date: {new Date(resource.lastDate).toLocaleDateString("en-IN")}</span>
                    </div>
                  )}
                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-ink-950 hover:bg-ink-800 text-white transition-colors py-3 rounded-full font-semibold text-sm"
                  >
                    Access Resource <ExternalLink size={15} />
                  </a>
                </div>
              </Reveal>
            ))
          ) : (
            <div className="col-span-full text-center py-24 bg-white rounded-2xl ring-1 ring-ink-950/8 border border-dashed border-ink-950/15">
              <p className="text-mist-600 text-lg font-medium">Resources are being curated. Please check back soon.</p>
            </div>
          )}
        </div>

        <DownloadsSection />
      </div>
    </div>
  );
}
