"use client";

interface ExamResource {
  id: string;
  title: string;
  type: string;
  lastDate?: string;
}

const FALLBACK: ExamResource[] = [
  { id: "notice-imucet", title: "Admission open — IMU CET 2027", type: "notice" },
  { id: "notice-seminar", title: "Free online seminars starting soon", type: "notice" },
  { id: "notice-mentor", title: "Mentorship by Ex-Captains & Chief Engineers", type: "notice" },
];

export default function ResourceTicker({ resources }: { resources: ExamResource[] }) {
  const source = resources.length ? resources : FALLBACK;

  // Duplicate the set an even number of times so the -50% marquee loop is seamless.
  const copies = Math.max(2, Math.ceil(12 / source.length / 2) * 2);
  const items = Array.from({ length: copies }, () => source).flat();

  return (
    <div className="relative overflow-hidden border-y border-brass-400/25 bg-ink-950/85 backdrop-blur-sm py-3">
      {/* Fade edges */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-16 md:w-28 z-10"
        style={{ background: "linear-gradient(to right, rgba(8,18,38,0.95), transparent)" }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-16 md:w-28 z-10"
        style={{ background: "linear-gradient(to left, rgba(8,18,38,0.95), transparent)" }}
      />

      <div className="flex w-max animate-marquee whitespace-nowrap">
        {items.map((r, i) => (
          <span
            key={`${r.id}-${i}`}
            className="bearing inline-flex items-center gap-3 px-8 text-brass-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brass-400 animate-pulse" aria-hidden="true" />
            {r.title}
            {r.lastDate && (
              <span className="text-brass-400/60 normal-case tracking-normal">
                · Last date {new Date(r.lastDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
