import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { Anchor, Mail, Phone, MapPin } from "lucide-react";
import { getContactSettings } from "@/lib/data";

export default async function Footer() {
  "use cache";
  cacheLife("days"); // so the © year rolls over within a day of Jan 1
  cacheTag("contact-settings"); // admin contact-settings saves refresh the footer too
  const settings = await getContactSettings();

  return (
    <footer style={{ background: "#0a1535" }} className="text-gray-300">
      <div className="container mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-yellow-400 p-2 rounded-lg text-brand-950 group-hover:bg-yellow-300 transition-colors">
                <Anchor size={22} />
              </div>
              <span className="text-xl font-black tracking-tight text-white">North Maritime</span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-sm">
              India's trusted training institute for Merchant Navy aspirants.
              Empowering students and building maritime careers since 2010.
            </p>
            <div className="flex gap-3 pt-2">
              {["FB", "IG", "YT"].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white hover:bg-yellow-400 hover:text-brand-950 transition-colors"
                  style={{ background: "rgba(255,255,255,0.08)" }}>
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-black text-white mb-5 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Resources", href: "/resources" },
                { label: "Contact", href: "/contact" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="hover:text-yellow-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-sm font-black text-white mb-5 uppercase tracking-widest">Programs</h3>
            <ul className="space-y-3 text-sm">
              {[
                "IMU CET Preparation",
                "Sponsorship Classes",
                "Interview Guidance",
                "Medical Pre-Screening",
              ].map((item) => (
                <li key={item}>
                  <Link href="/resources" className="hover:text-yellow-400 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-black text-white mb-5 uppercase tracking-widest">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-yellow-400 mt-0.5 shrink-0" size={18} />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-yellow-400 shrink-0" size={18} />
                <a href={`tel:+${settings.whatsappPhone}`} className="hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-yellow-400 shrink-0" size={18} />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">{settings.email}</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="container mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} North Maritime Institute. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/admin" className="hover:text-white transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
