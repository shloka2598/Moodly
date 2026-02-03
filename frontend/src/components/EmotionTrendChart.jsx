import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const emotionToScore = (emotion) => {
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

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;

  const { emotion, confidence, date } = payload[0].payload;

  return (
    <div className="bg-white shadow-lg rounded-xl px-4 py-3 border text-sm">
      <p className="font-medium capitalize text-gray-900">{emotion}</p>
      <p className="text-gray-600">
        Confidence: {Math.round(confidence * 100)}%
      </p>
      <p className="text-xs text-gray-400 mt-1">{date}</p>
    </div>
  );
}

function EmotionTrendChart({ entries = [] }) {
  const data = entries.map((e, index) => ({
    index: index + 1,
    mood: emotionToScore(e.rawEmotion),
    emotion: e.rawEmotion,
    confidence: e.confidence,
    date: new Date(e.createdAt).toLocaleDateString(),
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 30 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

        <XAxis
          dataKey="index"
          tick={{ fill: "#6b7280", fontSize: 12 }}
          label={{
            value: "Check-ins (recent → older)",
            position: "insideBottom",
            offset: -10,
            fill: "#6b7280",
            fontSize: 12,
          }}
        />

        <YAxis
          domain={[-2.5, 2.5]}
          ticks={[-2, -1, 0, 1, 2]}
          tick={{ fill: "#6b7280", fontSize: 12 }}
          label={{
            value: "Emotional scale",
            angle: -90,
            position: "insideLeft",
            fill: "#6b7280",
            fontSize: 12,
          }}
        />

        <Tooltip content={<CustomTooltip />} />

        <Line
          type="monotone"
          dataKey="mood"
          stroke="#6366f1"
          strokeWidth={3}
          dot={{ r: 4, fill: "#6366f1" }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default EmotionTrendChart;
