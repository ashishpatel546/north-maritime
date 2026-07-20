import { getResources } from "@/lib/data";
import { Calendar, ExternalLink, FileText, Info } from "lucide-react";
import type { Metadata } from "next";
import DownloadsSection from "@/components/resources/DownloadsSection";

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
      case "EXAM": return <FileText className="text-red-500" size={24} />;
      case "INFORMATION": return <Info className="text-blue-500" size={24} />;
      case "OTHERS": return <FileText className="text-gray-500" size={24} />;
    }
  };

  const getTypeStyle = (type: ResourceType) => {
    switch (type) {
      case "EXAM": return "bg-red-50 text-red-600 border-red-200";
      case "INFORMATION": return "bg-blue-50 text-blue-600 border-blue-200";
      case "OTHERS": return "bg-gray-50 text-gray-600 border-gray-200";
    }
  };

  return (
    <div className="pt-24 pb-24 min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">Study Material</p>
          <h1 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">Candidate Resources</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            We are constantly adding curated resources to assist our candidates in their preparation journey.
            Check back frequently for new mock exams, interview guides, and maritime updates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.length > 0 ? (
            resources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getTypeIcon(resource.type)}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getTypeStyle(resource.type)}`}>
                    {resource.type}
                  </span>
                </div>

                <h3 className="text-xl font-black text-brand-950 mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-6 grow line-clamp-3 text-sm leading-relaxed">{resource.description}</p>

                <div className="mt-auto space-y-3">
                  {resource.lastDate && (
                    <div className="flex items-center gap-2 text-sm text-red-500 font-bold bg-red-50 px-3 py-2 rounded-lg">
                      <Calendar size={15} />
                      <span>Last Date: {new Date(resource.lastDate).toLocaleDateString("en-IN")}</span>
                    </div>
                  )}
                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-brand-950 hover:bg-brand-800 text-white transition-colors py-3 rounded-xl font-bold text-sm"
                  >
                    Access Resource <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-400 text-lg font-medium">Resources are being curated. Please check back soon!</p>
            </div>
          )}
        </div>

        <DownloadsSection />
      </div>
    </div>
  );
}
