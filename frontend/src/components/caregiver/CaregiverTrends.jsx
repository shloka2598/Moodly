import EmotionTrendChart from "../EmotionTrendChart";
import EmotionStabilityChart from "../EmotionStabilityChart";
import EmotionDistributionChart from "../EmotionDistributionChart";

function CaregiverTrends({ entries, range, setRange }) {
  return (
    <div className="space-y-10">
      <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Emotional trends
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Long-term emotional patterns based on daily check-ins
          </p>
        </div>

        <button
          onClick={() => alert("PDF export coming soon")}
          className="
      flex items-center gap-2
      px-5 py-2.5
      rounded-full
      bg-indigo-500
      hover:bg-indigo-600
      text-white
      text-sm
      font-medium
      transition
    "
        >
          Download report (PDF)
        </button>
      </div>

      <div className="flex gap-2">
        {[15, 50, 100].map((n) => (
          <button
            key={n}
            onClick={() => setRange(n)}
            className={`px-4 py-1.5 rounded-full text-sm ${
              range === n
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Last {n}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="h-[420px]">
          <EmotionTrendChart entries={entries.slice(-range)} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-md font-semibold mb-2">Emotional Volatility</h3>
          <EmotionStabilityChart entries={entries.slice(-range)} />
          <p className="text-sm text-gray-600 mt-3">
            Measures how much emotional expressions fluctuate over time.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-md font-semibold mb-2">Emotional Balance</h3>
          <EmotionDistributionChart entries={entries.slice(-range)} />
          <p className="text-sm text-gray-600 mt-3">
            Overall composition of observed expressions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CaregiverTrends;
