"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar({ isAdmin }: { isAdmin: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      style={{ backgroundColor: "#0f1f4a" }}
      className="fixed top-0 w-full z-50 shadow-lg"
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <Image
              src="/logo.jpeg"
              alt="North Maritime Logo"
              width={38}
              height={38}
              className="object-contain rounded"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-white font-black text-lg tracking-wide">NORTH MARITIME</span>
            <span className="text-yellow-400 text-xs font-semibold tracking-widest uppercase">Merchant Navy Academy</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-5 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`relative text-sm uppercase tracking-wider font-bold transition-colors pb-1 ${
                isActive(link.href)
                  ? "text-yellow-400"
                  : "text-gray-300 hover:text-yellow-400"
              }`}
            >
              {link.name}
              {isActive(link.href) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 rounded-full" />
              )}
            </Link>
          ))}

          {isAdmin && (
            <Link
              href="/admin"
              className={`flex items-center gap-1.5 text-sm uppercase tracking-wider font-bold transition-colors pb-1 ${
                pathname.startsWith("/admin")
                  ? "text-yellow-400"
                  : "text-gray-300 hover:text-yellow-400"
              }`}
            >
              <Shield size={14} /> Admin
            </Link>
          )}

          <Link
            href="/contact"
            className="ml-2 bg-yellow-400 hover:bg-yellow-300 text-brand-950 font-black text-sm px-5 py-2.5 rounded-full transition-all shadow-lg uppercase tracking-wide"
          >
            Enroll Now
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ backgroundColor: "#0a1535" }}
            className="md:hidden border-t border-white/10"
          >
            <div className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-bold text-base py-2 border-b border-white/5 uppercase tracking-wide ${
                    isActive(link.href) ? "text-yellow-400" : "text-gray-200"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {isAdmin && (
                <Link href="/admin" onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 font-bold text-base py-2 border-b border-white/5 text-yellow-300 uppercase">
                  <Shield size={14} /> Admin
                </Link>
              )}
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}
                className="mt-2 bg-yellow-400 text-brand-950 font-black text-sm px-5 py-3 rounded-full text-center uppercase">
                Enroll Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
