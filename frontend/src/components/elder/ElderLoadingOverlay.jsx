import { useEffect, useState } from "react";

function ElderLoadingOverlay({ message = "Analyzing your photo", subtext }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 96) return prev;
        const increment = Math.random() * 6 + 2;
        return Math.min(96, Math.round(prev + increment));
      });
    }, 450);

    return () => clearInterval(interval);
  }, [message]);
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-white/70 backdrop-blur-md" />

      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-indigo-200/60 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-indigo-100/80 blur-3xl" />

      <div className="relative h-full flex items-center justify-center px-6">
        <div className="w-full max-w-lg bg-white/80 border border-indigo-100 rounded-3xl p-10 text-center shadow-xl">
          <div className="mx-auto mb-6 h-14 w-14 rounded-full border-4 border-indigo-200 border-t-indigo-500 animate-spin" />

          <h2 className="text-2xl font-semibold text-gray-900">
            {message}
          </h2>
          <p className="mt-3 text-gray-600">
            {subtext || "Analyzing your photo, just a moment…"}
          </p>

          <div className="mt-6">
            <div className="h-2 rounded-full bg-indigo-100 overflow-hidden">
              <div
                className="h-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-gray-500">{progress}% complete</p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs text-indigo-700">
            {[
              "Securing your check-in",
              "Reading facial cues",
              "Preparing gentle ideas",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1.5"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ElderLoadingOverlay;
