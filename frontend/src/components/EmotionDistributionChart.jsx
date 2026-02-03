import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = {
  positive: "#6366F1",
  neutral: "#CBD5E1",
  negative: "#F59E0B",
};

function EmotionDistributionChart({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="h-[220px] flex items-center justify-center text-sm text-gray-500">
        Not enough data
      </div>
    );
  }

  const counts = { positive: 0, neutral: 0, negative: 0 };

  entries.forEach((e) => {
    if (e.rawEmotion === "happy") counts.positive++;
    else if (e.rawEmotion === "neutral") counts.neutral++;
    else counts.negative++;
  });

  const data = [
    { name: "Positive", value: counts.positive, key: "positive" },
    { name: "Neutral", value: counts.neutral, key: "neutral" },
    { name: "Negative", value: counts.negative, key: "negative" },
  ].filter((d) => d.value > 0);

  return (
    <div className="h-[220px] pl-2">
      {" "}
      {/* 👈 optical centering */}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={65}
            outerRadius={95}
            paddingAngle={4}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.key} fill={COLORS[entry.key]} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [`${value} days`, name]} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EmotionDistributionChart;
