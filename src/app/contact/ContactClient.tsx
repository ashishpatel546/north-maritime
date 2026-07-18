"use client";

import { useState } from "react";
import QRCode from "react-qr-code";
import { Mail, Phone, MapPin, MessageCircle, Send, Loader2, CheckCircle2 } from "lucide-react";

interface ContactSettings {
  phone: string;
  whatsappPhone: string;
  email: string;
  address: string;
}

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
    <div className="pt-24 pb-24 min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">Reach Out</p>
          <h1 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">Get in Touch</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Have questions about IMU CET preparation or upcoming seminars?
            Reach out to us instantly via WhatsApp or submit the form below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <CheckCircle2 size={64} className="text-green-500 mb-4" />
                <h2 className="text-2xl font-black text-brand-950 mb-3">Thank You!</h2>
                <p className="text-gray-600">Your enquiry has been saved. We're opening WhatsApp so you can connect with us directly.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-black text-brand-950 mb-6">Send Us a Message</h2>

                {error && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-5 border border-red-100">{error}</div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-black text-gray-600 mb-1.5 uppercase tracking-wide">Full Name *</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition-all text-sm"
                      placeholder="John Doe" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-xs font-black text-gray-600 mb-1.5 uppercase tracking-wide">Email *</label>
                      <input type="email" id="email" name="email" required value={formData.email} onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition-all text-sm"
                        placeholder="john@example.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-black text-gray-600 mb-1.5 uppercase tracking-wide">Phone *</label>
                      <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition-all text-sm"
                        placeholder="+91 9876543210" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-black text-gray-600 mb-1.5 uppercase tracking-wide">Message *</label>
                    <textarea id="message" name="message" required rows={4} value={formData.message} onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition-all resize-none text-sm"
                      placeholder="How can we help you?" />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full bg-yellow-400 hover:bg-yellow-300 text-brand-950 font-black py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-60 uppercase tracking-wide">
                    {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                    {submitting ? "Submitting..." : "Submit & Open WhatsApp"}
                  </button>
                  <p className="text-xs text-gray-400 text-center">Your details are saved to our enquiry list and we'll reach out within 24 hours.</p>
                </form>
              </>
            )}
          </div>

          {/* Contact Info & QR */}
          <div className="space-y-6">
            <div className="p-8 md:p-10 rounded-3xl text-white shadow-xl" style={{ background: "#0f1f4a" }}>
              <h2 className="text-2xl font-black mb-8">Contact Information</h2>
              <ul className="space-y-6">
                {[
                  { icon: <MapPin className="text-yellow-400" size={22} />, label: "Our Location", value: settings.address },
                  { icon: <Phone className="text-yellow-400" size={22} />, label: "Phone", value: settings.phone, href: `tel:+${settings.whatsappPhone}` },
                  { icon: <Mail className="text-yellow-400" size={22} />, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
                ].map(({ icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.08)" }}>
                      {icon}
                    </div>
                    <div>
                      <p className="font-bold text-base mb-0.5">{label}</p>
                      {href
                        ? <a href={href} className="text-gray-300 hover:text-white transition-colors text-sm">{value}</a>
                        : <p className="text-gray-300 text-sm">{value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* WhatsApp QR */}
            <div className="bg-green-50 p-8 rounded-3xl border border-green-200 flex flex-col md:flex-row items-center gap-6 shadow-sm">
              <div className="bg-white p-3 rounded-2xl shadow-md shrink-0">
                <QRCode value={whatsappLink} size={130} fgColor="#16a34a" />
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                  <MessageCircle className="text-green-600" size={26} />
                  <h2 className="text-xl font-black text-green-900">Scan to Chat</h2>
                </div>
                <p className="text-green-700 text-sm mb-5">Scan the QR code to instantly start a WhatsApp conversation with our counselors.</p>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
                  className="inline-block bg-green-600 hover:bg-green-500 text-white font-black py-2.5 px-7 rounded-full transition-all shadow-md text-sm uppercase tracking-wide">
                  Open WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
