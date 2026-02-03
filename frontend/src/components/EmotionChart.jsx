import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: 1, value: 62 },
  { day: 2, value: 61 },
  { day: 3, value: 60 },
  { day: 4, value: 58 },
  { day: 5, value: 57 },
  { day: 6, value: 56 },
  { day: 7, value: 55 },
  { day: 8, value: 54 },
  { day: 9, value: 53 },
  { day: 10, value: 52 },
  { day: 11, value: 51 },
  { day: 12, value: 50 },
  { day: 13, value: 49 },
  { day: 14, value: 48 },
];

function EmotionChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 20, right: 32, left: 16, bottom: 40 }}
      >
        <XAxis
          dataKey="day"
          type="number"
          domain={[1, 14]}
          ticks={[1, 4, 7, 10, 14]}
          allowDuplicatedCategory={false}
          tickFormatter={(v) => `Day ${v}`}
          tick={{ fontSize: 12, fill: "#6b7280" }}
          tickMargin={12}
          axisLine={false}
          tickLine={false}
          padding={{ left: 20, right: 20 }}
        />

        <YAxis domain={[45, 65]} hide />

        <Tooltip
          cursor={{ stroke: "#e5e7eb", strokeWidth: 1 }}
          contentStyle={{
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            border: "1px solid #e5e7eb",
            fontSize: "12px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
          }}
          labelFormatter={(label) => `Day ${label}`}
          formatter={(value) => [`Score ${value}`, "Expression"]}
        />

        <Line
          type="monotone"
          dataKey="value"
          stroke="#6366f1"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 4 }}
          animationDuration={800}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default EmotionChart;
