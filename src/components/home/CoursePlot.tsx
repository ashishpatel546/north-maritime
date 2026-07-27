"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

const WAYPOINTS = [
  {
    id: "WPT 01",
    title: "IMU CET",
    desc: "Target batches and an updated syllabus to crack the Indian Maritime University entrance.",
    x: 120,
    y: 228,
  },
  {
    id: "WPT 02",
    title: "Sponsorship",
    desc: "Mock panels that prepare you for shipping-company sponsorship interviews.",
    x: 360,
    y: 120,
  },
  {
    id: "WPT 03",
    title: "Academy",
    desc: "Enter pre-sea training with medicals cleared by DG-approved doctors.",
    x: 600,
    y: 208,
  },
  {
    id: "WPT 04",
    title: "First Voyage",
    desc: "Step aboard as a cadet — the first stripe on your shoulder.",
    x: 840,
    y: 92,
  },
  {
    id: "WPT 05",
    title: "Command",
    desc: "The bridge is yours. Captain or Chief Engineer — the ceiling is open sea.",
    x: 1080,
    y: 166,
  },
];

const COURSE_PATH =
  "M30 246 C 70 244, 90 235, 120 228 C 200 216, 280 122, 360 120 C 440 118, 520 208, 600 208 C 680 208, 760 94, 840 92 C 920 90, 1000 168, 1080 166 C 1110 165, 1140 158, 1170 152";

/* Crop the chart to the band the course actually occupies */
const VIEW_Y = 58;
const VIEW_H = 224;

export default function CoursePlot() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <div ref={ref}>
      {/* ── Desktop: plotted chart ── */}
      <div className="hidden md:block">
        <div className="relative">
          <svg
            viewBox={`0 ${VIEW_Y} 1200 ${VIEW_H}`}
            className="w-full h-auto"
            fill="none"
            aria-hidden="true"
          >
            {/* Full course, faint dashed — the route as planned */}
            <path
              d={COURSE_PATH}
              stroke="rgba(8,18,38,0.18)"
              strokeWidth="1.5"
              strokeDasharray="2 8"
              strokeLinecap="round"
            />
            {/* Course made good — draws with scroll */}
            <motion.path
              d={COURSE_PATH}
              stroke="var(--color-ink-900)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: reducedMotion ? 1 : pathLength }}
            />
          </svg>

          {/* Departure / arrival annotations */}
          <span className="bearing absolute left-[1%] bottom-[2%] text-ink-950/40">
            DEP — Classroom
          </span>
          <span className="bearing absolute right-[1%] top-[26%] text-ink-950/40">
            ARR — The Bridge
          </span>

          {/* Waypoint fixes */}
          {WAYPOINTS.map((wpt, i) => (
            <motion.div
              key={wpt.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(wpt.x / 1200) * 100}%`,
                top: `${((wpt.y - VIEW_Y) / VIEW_H) * 100}%`,
              }}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.18, ease: "easeOut" }}
            >
              <div className="relative flex items-center justify-center w-7 h-7 rounded-full border-2 border-brass-600 bg-paper shadow-[0_0_0_6px_rgba(161,98,7,0.12)]">
                <div className="w-2 h-2 rounded-full bg-brass-600" />
              </div>
              <span className="bearing absolute left-1/2 -translate-x-1/2 top-full mt-2 text-ink-950/60 whitespace-nowrap">
                {wpt.id}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Waypoint legs */}
        <div className="grid grid-cols-5 gap-6 mt-14">
          {WAYPOINTS.map((wpt, i) => (
            <motion.div
              key={wpt.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            >
              <p className="bearing text-brass-600 mb-2">{wpt.id}</p>
              <h3 className="nameplate text-ink-950 font-bold text-lg mb-2">{wpt.title}</h3>
              <p className="text-mist-600 text-sm leading-relaxed">{wpt.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Mobile: vertical passage rail ── */}
      <div className="md:hidden relative pl-8">
        <div
          className="absolute left-2.25 top-2 bottom-2 w-px border-l-2 border-dashed border-ink-950/20"
          aria-hidden="true"
        />
        <div className="space-y-10">
          {WAYPOINTS.map((wpt, i) => (
            <motion.div
              key={wpt.id}
              className="relative"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: "easeOut" }}
            >
              <div className="absolute -left-8 top-0.5 flex items-center justify-center w-5 h-5 rounded-full border-2 border-brass-600 bg-paper">
                <div className="w-1.5 h-1.5 rounded-full bg-brass-600" />
              </div>
              <p className="bearing text-brass-600 mb-1.5">{wpt.id}</p>
              <h3 className="nameplate text-ink-950 font-bold text-lg mb-1.5">{wpt.title}</h3>
              <p className="text-mist-600 text-sm leading-relaxed">{wpt.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
