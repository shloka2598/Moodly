import EmotionTrendChart from "../EmotionTrendChart";
import GenerateLink from "../GenerateLink";
import { analyzeTrend } from "../../utils/analyzeTrends";

function CaregiverHome({ entries, alert, range, setRange }) {
  const insight = analyzeTrend(entries);

  return (
    <>
      {entries.length === 0 && (
        <div className="mb-10">
          <GenerateLink />
        </div>
      )}

      {alert && (
        <div className="mb-10 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <p className="font-medium text-yellow-800">Attention needed</p>
          <p className="text-yellow-700 mt-1">{alert.message}</p>
        </div>
      )}

      {entries.length > 0 && (
        <div className="mb-8 bg-white rounded-2xl shadow-md p-6 flex justify-between gap-6">
          {/* Left content */}
          <div className="flex-1">
            <p className="text-sm text-gray-500">Overall insight</p>
            <p className="text-lg font-semibold text-gray-900">
              {insight.label}
            </p>
            <p className="text-sm text-gray-600 mt-1 max-w-xl">
              {insight.message}
            </p>
          </div>

          {/* Right badge wrapper */}
          <div className="flex items-center">
            <div
              className={`px-4 py-2 rounded-full text-sm font-medium leading-none whitespace-nowrap ${
                insight.severity === "high"
                  ? "bg-red-100 text-red-700"
                  : insight.severity === "medium"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
              }`}
            >
              {insight.severity === "high"
                ? "Attention needed"
                : insight.severity === "medium"
                  ? "Watch closely"
                  : "Stable"}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex justify-between mb-4">
          <h2 className="text-lg font-semibold">Emotional trend</h2>

          <div className="flex gap-2">
            {[15, 50, 100].map((n) => (
              <button
                key={n}
                onClick={() => setRange(n)}
                className={`px-4 py-1.5 rounded-full text-sm ${
                  range === n
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                Last {n}
              </button>
            ))}
          </div>
        </div>

        <div className="h-[360px]">
          <EmotionTrendChart entries={entries.slice(-range)} />
        </div>
      </div>
    </>
  );
}

export default CaregiverHome;
