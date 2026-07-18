import Link from "next/link";
import { FileText, Users, Download, Settings, ArrowRight } from "lucide-react";

const sections = [
  {
    href: "/admin/resources",
    icon: FileText,
    label: "Resources",
    desc: "Add, edit and delete preparation resources visible to candidates.",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    iconColor: "text-blue-600",
  },
  {
    href: "/admin/promoters",
    icon: Users,
    label: "Promoters",
    desc: "Manage promoter profiles, photos and designations shown on the About page.",
    color: "bg-purple-50 text-purple-700 border-purple-200",
    iconColor: "text-purple-600",
  },
  {
    href: "/admin/contacts",
    icon: Download,
    label: "Enquiries",
    desc: "Download month-by-month CSV of contact form submissions.",
    color: "bg-green-50 text-green-700 border-green-200",
    iconColor: "text-green-600",
  },
  {
    href: "/admin/contact-settings",
    icon: Settings,
    label: "Contact Settings",
    desc: "Update phone number, email address, and WhatsApp number.",
    color: "bg-yellow-50 text-yellow-700 border-yellow-200",
    iconColor: "text-yellow-600",
  },
];

export default function AdminOverview() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-brand-950">Dashboard</h1>
        <p className="text-gray-500 mt-1">Manage website content from here.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {sections.map(({ href, icon: Icon, label, desc, color, iconColor }) => (
          <Link
            key={href}
            href={href}
            className={`block p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow group`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${color}`}>
                <Icon size={22} className={iconColor} />
              </div>
              <div className="flex-1">
                <h2 className="font-black text-brand-950 text-lg mb-1">{label}</h2>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
              <ArrowRight size={20} className="text-gray-400 group-hover:text-brand-600 group-hover:translate-x-1 transition-all mt-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
