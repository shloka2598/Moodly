import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";

const formatSigned = (value) => {
  if (value === null || value === undefined) return null;
  return value > 0 ? `+${value}` : `${value}`;
};

const emotionPalette = {
  happy: "#6366f1",
  neutral: "#94a3b8",
  sad: "#f59e0b",
  angry: "#ef4444",
  fear: "#f97316",
  unknown: "#cbd5f5",
};

const SUMMARY_EMOTIONS = ["happy", "neutral", "sad", "angry", "fear"];

const buildSummaryData = (summaryCounts = {}) =>
  SUMMARY_EMOTIONS.map((emotion) => ({
    emotion,
    count: summaryCounts[emotion] || 0,
    color: emotionPalette[emotion] || "#cbd5e1",
  }));

const SummaryTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { emotion, count } = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs shadow">
      <p className="font-medium capitalize text-gray-900">{emotion}</p>
      <p className="text-gray-600">{count} check-ins</p>
    </div>
  );
};

const SparklineTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { emotion, confidence } = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs shadow">
      <p className="font-medium capitalize text-gray-900">{emotion}</p>
      <p className="text-gray-600">
        Confidence: {Math.round(confidence * 100)}%
      </p>
    </div>
  );
};

const Ring = ({ value = 0, label }) => {
  const safeValue = Math.max(0, Math.min(value, 100));
  return (
    <div className="flex items-center gap-4">
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-lg font-semibold text-indigo-600"
        style={{
          background: `conic-gradient(#6366f1 ${safeValue * 3.6}deg, #e2e8f0 0deg)`,
        }}
      >
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-sm text-gray-700">
          {safeValue}
        </div>
      </div>
      <div>
        <p className="text-sm text-gray-500">Stability</p>
        <p className="text-base font-semibold text-gray-900">{label}</p>
      </div>
    </div>
  );
};

function ElderResult({ result, onDone, onDownloadReport, reportLoading }) {
  const metrics = result.metrics || {};
  const hasMetrics = Boolean(result.metrics);
  const summaryData = buildSummaryData(metrics.summaryCounts || {});
  const trendSeries = (metrics.last7Series || []).map((point, idx) => ({
    index: point.index ?? idx + 1,
    score: Number(point.score) || 0,
    confidence: Number(point.confidence) || 0,
    emotion: point.emotion || "neutral",
    date: point.date,
  }));
  const volatilitySeries = (metrics.volatilitySeries || []).map((point, idx) => ({
    index: point.index ?? idx + 1,
    change: Number(point.change) || 0,
  }));
  const trendChartData =
    trendSeries.length > 0
      ? trendSeries
      : [
          { index: 1, score: 0, emotion: "neutral", confidence: 0 },
          { index: 2, score: 0, emotion: "neutral", confidence: 0 },
          { index: 3, score: 0, emotion: "neutral", confidence: 0 },
          { index: 4, score: 0, emotion: "neutral", confidence: 0 },
          { index: 5, score: 0, emotion: "neutral", confidence: 0 },
        ];
  const volatilityChartData =
    volatilitySeries.length > 0
      ? volatilitySeries
      : [
          { index: 1, change: 0 },
          { index: 2, change: 0 },
          { index: 3, change: 0 },
          { index: 4, change: 0 },
          { index: 5, change: 0 },
        ];
  const todayScore =
    trendSeries.length > 0 ? trendSeries[trendSeries.length - 1].score : null;
  const stabilityLabel =
    metrics.stabilityScore === null
      ? "Building data"
      : metrics.stabilityScore >= 80
        ? "Very steady"
        : metrics.stabilityScore >= 60
          ? "Mostly steady"
          : metrics.stabilityScore >= 40
            ? "Mixed"
            : "Highly variable";

  const deltaLabel =
    metrics.deltaScore === null
      ? "Building baseline"
      : metrics.deltaScore > 0
        ? "Above usual"
        : metrics.deltaScore < 0
          ? "Below usual"
          : "On baseline";
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        Thanks for checking in today
      </h2>

      <p className="text-gray-600 mb-6">
        Here’s a gentle snapshot based on today’s photo.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch">
        <div className="xl:col-span-3 bg-white rounded-2xl shadow-md p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-sm text-gray-500">Expression observed</p>
            <p className="text-2xl font-semibold text-gray-900 capitalize">
              {result.rawEmotion}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Confidence: {(result.confidence * 100).toFixed(0)}%
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wide text-gray-500">
              Confidence signal
            </span>
            <span className="px-3 py-1 rounded-full text-sm bg-indigo-50 text-indigo-700">
              {metrics.confidenceSignal || "Low"}
            </span>
          </div>
        </div>

        {hasMetrics ? (
          <>
            <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col h-full">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-500">Trend score</p>
                  <div className="relative group">
                    <span
                      className="w-5 h-5 rounded-full border border-gray-300 text-gray-500 text-xs flex items-center justify-center cursor-help"
                      aria-label="Trend score info"
                    >
                      i
                    </span>
                    <div className="absolute right-0 top-7 w-48 rounded-lg bg-gray-900 text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition pointer-events-none shadow-lg">
                      A weighted average of recent expressions from the last 7 check-ins.
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-semibold text-indigo-600">
                    {formatSigned(metrics.trendScore)}
                  </p>
                  <span className="text-xs text-gray-500">
                    Last {metrics.samplesUsed?.last7 || 0} check-ins
                  </span>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Higher is more positive, lower is more negative.
                </p>
                <div className="mt-2 text-xs text-gray-500 flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded-full bg-indigo-50 text-indigo-700">
                    Today: {todayScore !== null ? formatSigned(todayScore) : "—"}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                    Baseline: {metrics.baselineScore !== null ? metrics.baselineScore : "—"}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700">
                    Direction: {metrics.deltaScore > 0 ? "Upward" : metrics.deltaScore < 0 ? "Downward" : "Level"}
                  </span>
                </div>
                <div className="mt-3 text-xs text-gray-500 flex items-center justify-between">
                  <span>Scale: -2 (low) → +2 (high)</span>
                  <span>Signal: {metrics.confidenceSignal || "Low"}</span>
                </div>
              </div>
              <div className="mt-4 h-28 flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={trendChartData}
                    margin={{ top: 6, right: 8, left: 8, bottom: 6 }}
                  >
                    <XAxis dataKey="index" hide padding={{ left: 10, right: 10 }} />
                    <YAxis hide domain={[-2.5, 2.5]} />
                    <Tooltip content={<SparklineTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#6366f1"
                      strokeWidth={3}
                      dot={{ r: 3, fill: "#6366f1" }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-auto pt-3 border-t text-xs text-gray-500 flex items-center justify-between">
                <span>Trend window: 7 days</span>
                <span>Data points: {trendSeries.length}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col h-full">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-gray-500">Stability</p>
                  <div className="relative group">
                    <span
                      className="w-5 h-5 rounded-full border border-gray-300 text-gray-500 text-xs flex items-center justify-center cursor-help"
                      aria-label="Stability info"
                    >
                      i
                    </span>
                    <div className="absolute right-0 top-7 w-52 rounded-lg bg-gray-900 text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition pointer-events-none shadow-lg">
                      How steady recent expressions are. Higher means more consistent check-ins.
                    </div>
                  </div>
                </div>
                <Ring value={metrics.stabilityScore || 0} label={stabilityLabel} />
                <div className="mt-3 text-xs text-gray-500">
                  Steady days suggest consistent expression patterns.
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  Volatility line shows day-to-day changes.
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div className="rounded-lg bg-indigo-50 px-3 py-2">
                    Avg change:{" "}
                    {volatilitySeries.length > 0
                      ? (
                          volatilitySeries.reduce((sum, v) => sum + v.change, 0) /
                          volatilitySeries.length
                        ).toFixed(2)
                      : "—"}
                  </div>
                  <div className="rounded-lg bg-gray-100 px-3 py-2">
                    Last change:{" "}
                    {volatilitySeries.length > 0
                      ? volatilitySeries[volatilitySeries.length - 1].change.toFixed(2)
                      : "—"}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex-1">
                <p className="text-sm text-gray-500">Volatility</p>
                <div className="h-24 mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={volatilityChartData}
                      margin={{ top: 6, right: 8, left: 8, bottom: 6 }}
                    >
                      <XAxis dataKey="index" hide padding={{ left: 10, right: 10 }} />
                      <YAxis hide domain={[0, 2]} />
                      <Tooltip formatter={(v) => [v, "Change"]} />
                      <Line
                        type="monotone"
                        dataKey="change"
                        stroke="#f59e0b"
                        strokeWidth={2.5}
                        dot={{ r: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-auto pt-3 border-t text-xs text-gray-500 flex items-center justify-between">
                <span>Window: 7 days</span>
                <span>Volatility points: {volatilitySeries.length}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6 h-full">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-500">Change vs baseline</p>
                <div className="relative group">
                  <span
                    className="w-5 h-5 rounded-full border border-gray-300 text-gray-500 text-xs flex items-center justify-center cursor-help"
                    aria-label="Baseline info"
                  >
                    i
                  </span>
                  <div className="absolute right-0 top-7 w-52 rounded-lg bg-gray-900 text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition pointer-events-none shadow-lg">
                    Compares today’s expression against your 14-day baseline.
                  </div>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-semibold text-indigo-600">
                    {metrics.deltaScore !== null
                      ? formatSigned(metrics.deltaScore)
                      : "—"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {metrics.deltaPercent !== null
                      ? `${formatSigned(metrics.deltaPercent)}%`
                      : "Building baseline"}
                  </p>
                </div>
                <span className="text-sm text-gray-600">{deltaLabel}</span>
              </div>

              <div className="mt-6">
                <p className="text-sm text-gray-500 mb-2">Last 7 check-ins</p>
                <div className="h-24">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={summaryData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis type="category" dataKey="emotion" hide />
                      <Tooltip content={<SummaryTooltip />} />
                      <Bar dataKey="count" radius={[6, 6, 6, 6]}>
                        {summaryData.map((entry) => (
                          <Cell key={entry.emotion} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-600">
                  {summaryData.map((item) => (
                    <span
                      key={item.emotion}
                      className="flex items-center gap-2 rounded-full bg-white px-3 py-1 border"
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="capitalize">{item.emotion}</span>
                      <span className="text-gray-400">{item.count}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {result.category === "negative" && (
              <div className="xl:col-span-3 bg-white rounded-2xl shadow-md p-6">
                <p className="font-medium text-gray-900 mb-2">
                  Gentle options if you feel like it:
                </p>

                {result.activities?.length > 0 ? (
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    {result.activities.map((a, i) => {
                      if (typeof a === "string") {
                        return <li key={i}>{a}</li>;
                      }

                      const title = a?.title ? `${a.title} — ` : "";
                      const description = a?.description ?? "Activity";
                      const duration = a?.duration ? ` (${a.duration})` : "";

                      return (
                        <li key={i}>
                          {title}
                          {description}
                          {duration}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-600">
                    No activities suggested today.
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="xl:col-span-3 bg-white rounded-2xl shadow-md p-6">
            <p className="text-sm text-gray-600">
              More check-ins are needed to build a detailed snapshot.
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={onDownloadReport}
          disabled={reportLoading}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-full disabled:opacity-60"
        >
          {reportLoading ? "Preparing report…" : "Download report"}
        </button>
        <button
          onClick={onDone}
          className="w-full bg-gray-100 py-4 rounded-full"
        >
          Done
        </button>
      </div>
    </div>
  );
}

export default ElderResult;
