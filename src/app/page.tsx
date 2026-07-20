import { getActiveExamResources } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Award, Users, BookOpen, Compass, Navigation, Video, Globe, Laptop } from "lucide-react";
import ResourceTicker from "@/components/home/ResourceTicker";
import Reveal from "@/components/home/Reveal";

const dreams = [
  {
    image: "/images/dreams/bridge.jpg",
    alt: "Officer commanding a ship's navigation bridge",
    title: "Command Your Own Ship",
    desc: "From cadet to Captain — one day the bridge, and every decision on it, is yours.",
  },
  {
    image: "/images/dreams/uniform.jpg",
    alt: "Merchant Navy officer in formal white uniform",
    title: "Wear the Uniform With Pride",
    desc: "A uniform that earns respect in every port, in every country, every single time.",
  },
  {
    image: "/images/dreams/sunset.png",
    alt: "Cargo ship sailing into a golden sunset on the open ocean",
    title: "Sail Into a Life of Adventure",
    desc: "Sunsets over open water become your everyday view, not a once-a-year holiday.",
  },
  {
    image: "/images/dreams/portcity.jpg",
    alt: "Skyline of a major port city seen from the harbour",
    title: "See the World, Port by Port",
    desc: "Singapore this month, Rotterdam the next — your office changes the map every voyage.",
  },
  {
    image: "/images/dreams/deck.jpg",
    alt: "Sailor walking on the deck of a ship",
    title: "Live the Life You Imagined",
    desc: "Every day at sea writes another page of a story most people only dream about.",
  },
  {
    image: "/images/dreams/aerial.jpg",
    alt: "Aerial view of a ship crossing the open sea",
    title: "Chart Your Own Course",
    desc: "A career with no ceiling — command real decisions on waters that never stay the same.",
  },
];

export default async function Home() {
  const examResources = await getActiveExamResources();

  return (
    <div className="flex flex-col">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
        style={{
          backgroundImage: "url('/images/hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(15,31,74,0.64) 0%, rgba(15,31,74,0.44) 100%)" }} />
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 65% at 50% 55%, rgba(8,16,42,0.64) 0%, rgba(8,16,42,0) 70%)" }} />

        <div className="relative z-10 container mx-auto px-6 md:px-12 py-24 text-center">

          {/* EXAM Resources Ticker */}
          <ResourceTicker resources={examResources} />

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 text-white drop-shadow-xl">
            Launch Your<br />
            <span className="text-yellow-400">Merchant Navy Career</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-4 max-w-3xl mx-auto leading-relaxed font-light">
            North Maritime is launching soon — India&apos;s next premier Merchant Navy preparation platform.
            Join our <strong className="text-yellow-300">free online seminars</strong> and get a head start on your IMU CET journey.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-sm text-gray-300">
            {["Online Seminars Starting Soon", "Expert Mentorship", "IMU CET Preparation", "Sponsorship Guidance"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-green-400" /> {t}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="bg-yellow-400 hover:bg-yellow-300 text-brand-950 px-9 py-4 rounded-full font-black text-lg transition-all shadow-2xl hover:shadow-yellow-400/40 flex items-center justify-center gap-2 group">
              Register Interest
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/about"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-9 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center backdrop-blur-sm">
              Know More
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs">
          <span className="uppercase tracking-widest text-xs">Scroll</span>
          <div className="w-px h-10 bg-white/30 animate-pulse" />
        </div>
      </section>

      {/* ── DREAMS ───────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">Picture Yourself Here</p>
            <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">The Life You&apos;re Dreaming Of Is Real</h2>
            <p className="text-gray-500 text-lg">
              Every Captain, every Chief Engineer, every officer standing on a bridge somewhere in the world started exactly where you are now. Here&apos;s what&apos;s waiting for you.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {dreams.map((dream, i) => (
              <Reveal
                key={dream.title}
                delay={i * 0.08}
                className="relative aspect-4/3 sm:aspect-3/4 rounded-3xl overflow-hidden group shadow-lg"
              >
                <Image
                  src={dream.image}
                  alt={dream.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 sm:via-black/15 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
                  <h3 className="text-white font-black text-base sm:text-lg md:text-xl leading-tight mb-1 drop-shadow-lg">
                    {dream.title}
                  </h3>
                  <p className="text-gray-200 text-xs sm:text-sm leading-snug drop-shadow-lg">{dream.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section style={{ background: "#0f1f4a" }} className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Pre-Registrations" },
              { number: "10+", label: "Expert Mentors" },
              { number: "Free", label: "Online Seminars" },
              { number: "100%", label: "Dedicated Support" },
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <h3 className="text-4xl md:text-5xl font-black text-yellow-400 mb-1">{stat.number}</h3>
                <p className="text-gray-400 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SUMMARY ────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <Reveal>
              <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">Who We Are</p>
              <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6 leading-tight">
                Preparing You for<br />Life at Sea
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5 text-lg">
                North Maritime is a new-age Merchant Navy preparation academy, currently conducting <strong>online seminars and mentorship sessions</strong> as we build towards our full coaching launch.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our team of experienced Ex-Captains and Chief Engineers guide aspirants through every step — from IMU CET preparation to company sponsorship interviews — completely online.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "Pre-Screening Medicals by DG Approved Doctors",
                  "Company Sponsorship Interview Preparation",
                  "IMU CET Target Batches with Updated Curriculum",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <CheckCircle2 className="text-yellow-500 shrink-0" size={22} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about"
                className="inline-flex items-center gap-2 bg-brand-950 hover:bg-brand-800 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg group">
                Our Story <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>

            <Reveal delay={0.15} className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl p-8 flex flex-col items-center text-center aspect-square justify-center shadow-md" style={{ background: "#dce6ff" }}>
                <Laptop size={44} className="mb-4 text-brand-600" />
                <h3 className="font-black text-lg text-brand-950 mb-2">Online Seminars</h3>
                <p className="text-sm text-brand-800/70">Live interactive sessions from home.</p>
              </div>
              <div className="rounded-3xl p-8 flex flex-col items-center text-center aspect-square justify-center shadow-xl" style={{ background: "#0f1f4a" }}>
                <Compass size={44} className="mb-4 text-yellow-400" />
                <h3 className="font-black text-lg text-white mb-2">Guided Direction</h3>
                <p className="text-sm text-gray-400">Step-by-step career roadmaps.</p>
              </div>
              <div className="rounded-3xl p-6 flex items-center gap-5 col-span-2 shadow-md" style={{ background: "#fbbf24" }}>
                <div className="shrink-0 w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                  <Globe size={32} className="text-brand-950" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-brand-950 mb-1">Global Opportunities</h3>
                  <p className="text-sm text-brand-950 leading-relaxed">Sail under globally reputed shipping companies, earn in foreign currency, and build a career recognized in every major port around the world.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────── */}
      <section style={{ background: "#f8fafc" }} className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-3">Our Strengths</p>
            <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">Why Choose North Maritime?</h2>
            <p className="text-gray-500 text-lg">
              Our proven methodology and experienced faculty make us a trusted name in maritime education.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Award size={32} className="text-yellow-500" />, bg: "#0f1f4a", title: "Expert Mentorship", desc: "Learn from Ex-Captains and Chief Engineers with decades of real-world sailing experience." },
              { icon: <BookOpen size={32} className="text-brand-500" />, bg: "#fff", title: "Comprehensive Material", desc: "Updated study content aligned with IMU CET syllabus and sponsorship interview patterns." },
              { icon: <Video size={32} className="text-yellow-500" />, bg: "#0f1f4a", title: "Live Online Sessions", desc: "Interactive webinars, mock interviews and Q&A sessions from anywhere in India." },
            ].map((feature, i) => (
              <Reveal
                key={i}
                delay={i * 0.1}
                style={{ background: feature.bg }}
                className="p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: feature.bg === "#fff" ? "#f0f4ff" : "rgba(255,255,255,0.1)" }}>
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-black mb-3 ${feature.bg === "#fff" ? "text-brand-950" : "text-white"}`}>
                  {feature.title}
                </h3>
                <p className={`leading-relaxed ${feature.bg === "#fff" ? "text-gray-600" : "text-gray-300"}`}>
                  {feature.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg, #0f1f4a 0%, #1d4ed8 100%)" }} className="py-20 text-center">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Your Maritime Career Awaits
            </h2>
            <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
              Register your interest now. Get notified when our online seminars go live and when full coaching begins.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919711741487"
                className="bg-yellow-400 hover:bg-yellow-300 text-brand-950 px-10 py-4 rounded-full font-black text-lg transition-all shadow-2xl hover:shadow-yellow-400/40">
                📞 Call: 9711741487
              </a>
              <Link href="/contact"
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg transition-all backdrop-blur-sm">
                Register Interest
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
