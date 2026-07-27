import { getActiveExamResources } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Phone, Anchor, BookOpen, Video } from "lucide-react";
import ResourceTicker from "@/components/home/ResourceTicker";
import Reveal from "@/components/home/Reveal";
import CoursePlot from "@/components/home/CoursePlot";
import NumberTicker from "@/components/home/NumberTicker";

const dreams = [
  {
    image: "/images/dreams/bridge.jpg",
    alt: "Officer commanding a ship's navigation bridge",
    fig: "FIG. 01 — THE BRIDGE",
    title: "Command Your Own Ship",
    desc: "From cadet to Captain — one day the bridge, and every decision on it, is yours.",
    span: "md:col-span-8",
    height: "h-64 sm:h-80 md:h-[26rem]",
  },
  {
    image: "/images/dreams/uniform.jpg",
    alt: "Merchant Navy officer in formal white uniform",
    fig: "FIG. 02 — THE UNIFORM",
    title: "Wear It With Pride",
    desc: "A uniform that earns respect in every port, in every country, every single time.",
    span: "md:col-span-4",
    height: "h-64 sm:h-80 md:h-[26rem]",
  },
  {
    image: "/images/dreams/sunset.png",
    alt: "Cargo ship sailing into a golden sunset on the open ocean",
    fig: "FIG. 03 — THE HORIZON",
    title: "Sail Into Adventure",
    desc: "Sunsets over open water become your everyday view, not a once-a-year holiday.",
    span: "md:col-span-4",
    height: "h-64 sm:h-80 md:h-[24rem]",
  },
  {
    image: "/images/dreams/portcity.jpg",
    alt: "Skyline of a major port city seen from the harbour",
    fig: "FIG. 04 — THE PORTS",
    title: "See the World, Port by Port",
    desc: "Singapore this month, Rotterdam the next — your office changes the map every voyage.",
    span: "md:col-span-8",
    height: "h-64 sm:h-80 md:h-[24rem]",
  },
  {
    image: "/images/dreams/deck.jpg",
    alt: "Sailor walking on the deck of a ship",
    fig: "FIG. 05 — THE DECK",
    title: "Live the Life You Imagined",
    desc: "Every day at sea writes another page of a story most people only dream about.",
    span: "md:col-span-5",
    height: "h-64 sm:h-80 md:h-[22rem]",
  },
  {
    image: "/images/dreams/aerial.jpg",
    alt: "Aerial view of a ship crossing the open sea",
    fig: "FIG. 06 — THE OPEN SEA",
    title: "Chart Your Own Course",
    desc: "A career with no ceiling — real decisions on waters that never stay the same.",
    span: "md:col-span-7",
    height: "h-64 sm:h-80 md:h-[22rem]",
  },
];

const credentials = [
  {
    icon: Anchor,
    index: "01",
    title: "Ex-Captains & Chief Engineers",
    desc: "Learn from officers with decades of real sea time — not career tutors reading from a manual.",
  },
  {
    icon: BookOpen,
    index: "02",
    title: "Updated Study Material",
    desc: "Content aligned with the current IMU CET syllabus and real sponsorship interview patterns.",
  },
  {
    icon: Video,
    index: "03",
    title: "Live Online Sessions",
    desc: "Interactive webinars, mock interviews and Q&A — join from anywhere in India.",
  },
];

const chartGrid = {
  backgroundImage:
    "linear-gradient(rgba(8,18,38,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(8,18,38,0.05) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
};

export default async function Home() {
  const examResources = await getActiveExamResources();

  return (
    <div className="flex flex-col">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-ink-950">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover ken-burns"
          />
        </div>
        {/* Left-weighted ink wash for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(8,18,38,0.92) 0%, rgba(8,18,38,0.72) 42%, rgba(8,18,38,0.28) 75%, rgba(8,18,38,0.45) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-48"
          style={{ background: "linear-gradient(to top, rgba(8,18,38,0.9), transparent)" }}
        />

        <div className="relative z-10 container mx-auto px-6 md:px-12 py-28 pb-36">
          <div className="max-w-4xl">
            <Reveal>
              <p className="bearing text-brass-400 mb-6">
                Merchant Navy Academy&ensp;·&ensp;India&ensp;·&ensp;28.61°N 77.20°E
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="nameplate font-bold text-white text-[2rem] sm:text-5xl lg:text-6xl leading-[1.05] mb-8">
                From Classroom
                <br />
                <span className="text-brass-400">to Command.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
                North Maritime is India&apos;s next Merchant Navy preparation platform — launching soon.
                Join our <strong className="text-brass-300 font-semibold">free online seminars</strong> and
                get a head start on IMU CET, sponsorship interviews, and life at sea.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-wrap gap-2.5 mb-10">
                {["Online Seminars", "IMU CET Prep", "Sponsorship Guidance", "Expert Mentorship"].map((t) => (
                  <span
                    key={t}
                    className="bearing text-white/70 border border-white/20 rounded-full px-4 py-2"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 bg-brass-400 hover:bg-brass-300 text-ink-950 px-9 py-4 rounded-full font-bold text-base transition-all shadow-xl shadow-brass-400/20 hover:shadow-brass-400/40"
                >
                  Register Interest
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center border border-white/30 hover:border-white/60 hover:bg-white/5 text-white px-9 py-4 rounded-full font-semibold text-base transition-all"
                >
                  Know More
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Live notices strip along the hero's waterline */}
        <div className="absolute bottom-0 inset-x-0 z-20">
          <ResourceTicker resources={examResources} />
        </div>
      </section>

      {/* ── PASSAGE PLAN (signature) ─────────────────────── */}
      <section className="py-24 md:py-32 bg-paper" style={chartGrid}>
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="max-w-3xl mb-16 md:mb-20">
            <p className="bearing text-brass-600 mb-4">Fix 01 — Passage Plan</p>
            <h2 className="nameplate font-bold text-ink-950 text-3xl md:text-5xl leading-tight mb-5">
              The voyage from
              <br />
              student to officer
            </h2>
            <p className="text-mist-600 text-lg leading-relaxed">
              Every Captain sailing today once sat where you are. This is the course — and we
              stand watch with you on the first two legs.
            </p>
          </Reveal>

          <CoursePlot />
        </div>
      </section>

      {/* ── INSTRUMENT READOUT (stats) ───────────────────── */}
      <section className="bg-ink-950 border-y border-brass-400/20 py-14">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:divide-x md:divide-white/10">
            {[
              { value: 500, suffix: "+", label: "Pre-Registrations" },
              { value: 10, suffix: "+", label: "Officer Mentors" },
              { value: 0, prefix: "₹", suffix: "", label: "Seminar Entry Fee" },
              { value: 100, suffix: "%", label: "Dedicated Support" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} className="text-center px-4">
                <p className="font-mono text-4xl md:text-5xl font-semibold text-brass-400 mb-2 tabular-nums">
                  {"prefix" in stat && stat.prefix}
                  <NumberTicker value={stat.value} />
                  {stat.suffix}
                </p>
                <p className="bearing text-mist-400">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE LIFE (dreams gallery) ────────────────────── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <Reveal className="max-w-3xl mb-14">
            <p className="bearing text-brass-600 mb-4">Fix 02 — The Life</p>
            <h2 className="nameplate font-bold text-ink-950 text-3xl md:text-5xl leading-tight mb-5">
              What you&apos;re really
              <br />
              signing up for
            </h2>
            <p className="text-mist-600 text-lg leading-relaxed">
              Not a syllabus. A life. Here&apos;s what&apos;s waiting on the other side of the exam.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-4">
            {dreams.map((dream, i) => (
              <Reveal
                key={dream.title}
                delay={(i % 2) * 0.1}
                className={`relative rounded-2xl overflow-hidden group ring-1 ring-ink-950/10 ${dream.span} ${dream.height}`}
              >
                <Image
                  src={dream.image}
                  alt={dream.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 60vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink-950/90 via-ink-950/25 to-transparent" />
                <span className="bearing absolute top-4 left-4 text-brass-300 bg-ink-950/60 backdrop-blur-sm border border-white/15 rounded-full px-3.5 py-1.5">
                  {dream.fig}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <h3 className="nameplate text-white font-bold text-lg md:text-xl leading-tight mb-1.5">
                    {dream.title}
                  </h3>
                  <p className="text-white/75 text-sm leading-snug max-w-md">{dream.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE CREW (about + credentials) ───────────────── */}
      <section className="py-24 md:py-32 bg-paper">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-start">
            <Reveal>
              <p className="bearing text-brass-600 mb-4">Fix 03 — The Crew</p>
              <h2 className="nameplate font-bold text-ink-950 text-3xl md:text-5xl leading-tight mb-6">
                Taught by officers,
                <br />
                not tutors
              </h2>
              <p className="text-mist-600 leading-relaxed mb-5 text-lg">
                North Maritime is a new-age Merchant Navy preparation academy, currently running{" "}
                <strong className="text-ink-950 font-semibold">online seminars and mentorship sessions</strong>{" "}
                as we build towards our full coaching launch.
              </p>
              <p className="text-mist-600 leading-relaxed mb-8">
                Our team of experienced Ex-Captains and Chief Engineers guides aspirants through
                every step — from IMU CET preparation to company sponsorship interviews — completely online.
              </p>
              <ul className="space-y-3.5 mb-10">
                {[
                  "Pre-screening medicals by DG-approved doctors",
                  "Company sponsorship interview preparation",
                  "IMU CET target batches with updated curriculum",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-ink-950/85 font-medium">
                    <CheckCircle2 className="text-brass-600 shrink-0" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 bg-ink-950 hover:bg-ink-800 text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-lg"
              >
                Our Story
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>

            <div className="space-y-4 md:pt-14">
              {credentials.map((cred, i) => (
                <Reveal
                  key={cred.index}
                  delay={0.1 + i * 0.1}
                  className="flex gap-5 bg-white rounded-2xl ring-1 ring-ink-950/8 p-6 md:p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-xl bg-ink-950 text-brass-400">
                    <cred.icon size={26} />
                  </div>
                  <div>
                    <p className="bearing text-brass-600 mb-1">{cred.index}</p>
                    <h3 className="font-bold text-ink-950 text-lg mb-1.5">{cred.title}</h3>
                    <p className="text-mist-600 text-sm leading-relaxed">{cred.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ALL HANDS (final CTA) ────────────────────────── */}
      <section className="relative bg-ink-950 py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 110%, rgba(227,179,65,0.14), transparent 70%)",
          }}
        />
        <div className="relative container mx-auto px-6 md:px-12 text-center">
          <Reveal>
            <p className="bearing text-brass-400 mb-6">Fix 04 — All Hands</p>
            <h2 className="nameplate font-bold text-white text-4xl md:text-6xl leading-[1.02] mb-6">
              Your watch
              <br />
              begins soon
            </h2>
            <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
              Register your interest now. Get notified the moment our online seminars go live
              and full coaching begins.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 bg-brass-400 hover:bg-brass-300 text-ink-950 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-brass-400/20 hover:shadow-brass-400/40"
              >
                Register Interest
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+919711741487"
                className="inline-flex items-center justify-center gap-2.5 border border-white/30 hover:border-white/60 hover:bg-white/5 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all"
              >
                <Phone size={19} />
                Call 97117 41487
              </a>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
