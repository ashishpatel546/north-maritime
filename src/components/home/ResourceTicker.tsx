"use client";

interface ExamResource {
  id: string;
  title: string;
  type: string;
  lastDate?: string;
}

export default function ResourceTicker({ resources }: { resources: ExamResource[] }) {
  if (!resources.length) {
    return (
      <div className="flex justify-center mb-8">
        <span
          className="inline-flex items-center gap-2 py-2 px-5 mx-2 rounded-full text-xs md:text-sm font-bold tracking-wider border border-yellow-400/60 text-yellow-300"
          style={{ background: "rgba(251,191,36,0.12)", backdropFilter: "blur(8px)" }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          ADMISSION OPEN — IMU CET 2027
        </span>
      </div>
    );
  }

  // Duplicate enough copies so the track always overflows the (now narrower) band,
  // keeping the -50% loop seamless even with very few resources.
  const copies = Math.max(2, Math.ceil(8 / resources.length / 2) * 2);
  const items = Array.from({ length: copies }, () => resources).flat();

  return (
    <div className="mb-8 flex justify-center px-2">
      <div className="relative overflow-hidden w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl rounded-full border border-yellow-400/30 py-2"
        style={{ background: "rgba(251,191,36,0.08)", backdropFilter: "blur(8px)" }}>
        {/* Fade edges */}
        <div className="absolute left-0 top-0 h-full w-8 md:w-12 z-10"
          style={{ background: "linear-gradient(to right, rgba(15,31,74,0.9), transparent)" }} />
        <div className="absolute right-0 top-0 h-full w-8 md:w-12 z-10"
          style={{ background: "linear-gradient(to left, rgba(15,31,74,0.9), transparent)" }} />

        <div
          className="flex whitespace-nowrap"
          style={{
            animation: "ticker-scroll 25s linear infinite",
          }}
        >
          {items.map((r, i) => (
            <span key={`${r.id}-${i}`} className="inline-flex items-center gap-2 px-4 md:px-6 text-xs md:text-sm font-bold text-yellow-300">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
              {r.title}
              {r.lastDate && (
                <span className="text-yellow-400/60 font-normal text-[10px] md:text-xs">
                  · Last Date: {new Date(r.lastDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </span>
              )}
            </span>
          ))}
        </div>

        <style jsx>{`
          @keyframes ticker-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </div>
  );
}
