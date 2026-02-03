import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const emotionScore = (emotion) => {
  switch (emotion) {
    case "happy":
      return 2;
    case "neutral":
      return 0;
    case "sad":
      return -1;
    case "fear":
    case "angry":
      return -2;
    default:
      return 0;
  }
};

function EmotionStabilityChart({ entries }) {
  if (!entries || entries.length < 2) {
    return (
      <div className="h-[220px] flex items-center justify-center text-sm text-gray-500">
        Not enough data
      </div>
    );
  }

  const data = entries
    .map((e, i) => {
      if (i === 0) return null;
      return {
        index: i,
        volatility: Math.abs(
          emotionScore(e.rawEmotion) - emotionScore(entries[i - 1].rawEmotion),
        ),
      };
    })
    .filter(Boolean);

  return (
    <div className="h-[220px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis hide />
          <YAxis hide />
          <Tooltip formatter={(v) => [v, "Emotional change"]} />
          <Line
            type="monotone"
            dataKey="volatility"
            stroke="#6366F1"
            strokeWidth={2.5}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EmotionStabilityChart;
