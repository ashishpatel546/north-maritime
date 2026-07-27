"use client";

import { useState } from "react";
import QRCode from "react-qr-code";
import { Mail, Phone, MapPin, MessageCircle, Send, Loader2, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/home/Reveal";

interface ContactSettings {
  phone: string;
  whatsappPhone: string;
  email: string;
  address: string;
}

const inputClasses =
  "w-full px-4 py-3 rounded-lg ring-1 ring-ink-950/15 focus:ring-2 focus:ring-brass-600 outline-none transition-all text-sm bg-white";

export default function ContactClient({ settings }: { settings: ContactSettings }) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const whatsappLink = `https://wa.me/${settings.whatsappPhone}`;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Something went wrong");

      setSubmitted(true);

      // Open WhatsApp after a small delay so the success state is visible
      setTimeout(() => {
        window.open(data.whatsappUrl, "_blank");
      }, 1000);
    } catch (err: any) {
      setError(err.message || "An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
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
            <p className="bearing text-brass-400 mb-4">Radio Room — All Channels Open</p>
            <h1 className="nameplate font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5">
              Get in touch
            </h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-2xl">
              Have questions about IMU CET preparation or upcoming seminars?
              Reach out instantly via WhatsApp or send us a message below.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="container mx-auto px-6 md:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl">

          {/* Contact Form */}
          <Reveal className="bg-white p-8 md:p-10 rounded-2xl ring-1 ring-ink-950/8 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <CheckCircle2 size={64} className="text-green-600 mb-4" />
                <h2 className="nameplate font-bold text-ink-950 text-2xl mb-3">Message received</h2>
                <p className="text-mist-600">
                  Your enquiry has been saved. We&apos;re opening WhatsApp so you can connect with us directly.
                </p>
              </div>
            ) : (
              <>
                <p className="bearing text-brass-600 mb-2">Transmit</p>
                <h2 className="nameplate font-bold text-ink-950 text-xl md:text-2xl mb-6">Send us a message</h2>

                {error && (
                  <div role="alert" className="bg-red-50 text-red-700 p-3 rounded-lg text-sm mb-5 border border-red-100">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="bearing block text-mist-600 mb-2">Full Name *</label>
                    <input type="text" id="name" name="name" required autoComplete="name" value={formData.name}
                      onChange={handleInputChange} className={inputClasses} placeholder="Your name" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="bearing block text-mist-600 mb-2">Email *</label>
                      <input type="email" id="email" name="email" required autoComplete="email" value={formData.email}
                        onChange={handleInputChange} className={inputClasses} placeholder="you@example.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="bearing block text-mist-600 mb-2">Phone *</label>
                      <input type="tel" id="phone" name="phone" required autoComplete="tel" value={formData.phone}
                        onChange={handleInputChange} className={inputClasses} placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="bearing block text-mist-600 mb-2">Message *</label>
                    <textarea id="message" name="message" required rows={4} value={formData.message}
                      onChange={handleInputChange} className={`${inputClasses} resize-none`}
                      placeholder="How can we help you?" />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full bg-brass-400 hover:bg-brass-300 text-ink-950 font-bold py-4 rounded-full transition-all shadow-lg shadow-brass-400/20 flex items-center justify-center gap-2 disabled:opacity-60">
                    {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                    {submitting ? "Submitting..." : "Submit & Open WhatsApp"}
                  </button>
                  <p className="text-xs text-mist-400 text-center">
                    Your details are saved to our enquiry list and we&apos;ll reach out within 24 hours.
                  </p>
                </form>
              </>
            )}
          </Reveal>

          {/* Contact Info & QR */}
          <div className="space-y-5">
            <Reveal delay={0.1} className="p-8 md:p-10 rounded-2xl text-white shadow-sm bg-ink-950">
              <p className="bearing text-brass-400 mb-2">Coordinates</p>
              <h2 className="nameplate font-bold text-xl md:text-2xl mb-8">Contact information</h2>
              <ul className="space-y-6">
                {[
                  { icon: <MapPin className="text-brass-400" size={22} />, label: "Our Location", value: settings.address },
                  { icon: <Phone className="text-brass-400" size={22} />, label: "Phone", value: settings.phone, href: `tel:+${settings.whatsappPhone}` },
                  { icon: <Mail className="text-brass-400" size={22} />, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
                ].map(({ icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-white/8 ring-1 ring-white/10">
                      {icon}
                    </div>
                    <div>
                      <p className="bearing text-mist-400 mb-1">{label}</p>
                      {href
                        ? <a href={href} className="text-white/85 hover:text-white transition-colors text-sm">{value}</a>
                        : <p className="text-white/85 text-sm">{value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* WhatsApp QR */}
            <Reveal delay={0.2} className="bg-white p-8 rounded-2xl ring-1 ring-ink-950/8 shadow-sm flex flex-col md:flex-row items-center gap-6">
              <div className="bg-white p-3 rounded-xl ring-1 ring-ink-950/10 shrink-0">
                <QRCode value={whatsappLink} size={130} fgColor="#081226" />
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                  <MessageCircle className="text-green-600" size={24} />
                  <h2 className="nameplate font-bold text-ink-950 text-lg">Scan to chat</h2>
                </div>
                <p className="text-mist-600 text-sm mb-5">
                  Scan the QR code to instantly start a WhatsApp conversation with our counselors.
                </p>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
                  className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold py-2.5 px-7 rounded-full transition-all shadow-md text-sm">
                  Open WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
