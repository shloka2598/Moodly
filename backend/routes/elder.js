const express = require("express");
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");
const Emotion = require("../models/EmotionEntry");

const router = express.Router();

const BRAND = {
  purple: "#6366f1",
  dark: "#0f172a",
  muted: "#64748b",
  soft: "#eef2ff",
  line: "#e2e8f0",
};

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

const emotionColor = (emotion) => {
  switch (emotion) {
    case "happy":
      return "#6366f1";
    case "neutral":
      return "#94a3b8";
    case "sad":
      return "#f59e0b";
    case "angry":
      return "#ef4444";
    case "fear":
      return "#f97316";
    default:
      return "#cbd5e1";
  }
};

const calcAge = (dob) => {
  if (!dob) return "—";
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
};

const buildSummaryText = (averageScore, entries) => {
  if (entries.length < 5) {
    return "We are still building a baseline. A few more check-ins will help create clearer patterns.";
  }
  if (averageScore >= 0.6) {
    return "Recent expressions lean positive overall. Keep the routine going and continue sharing daily check-ins.";
  }
  if (averageScore >= 0) {
    return "Expressions look mostly steady with a neutral balance. Maintain the daily check-in habit for clarity.";
  }
  return "Recent expressions trend slightly lower than usual. Gentle activities and a family check-in can help.";
};

const buildSmoothPath = (points) => {
  if (points.length < 2) return "";
  const path = [`M ${points[0].x} ${points[0].y}`];
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    path.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
  }
  return path.join(" ");
};

const buildLineChartSvg = (points) => {
  const width = 520;
  const height = 180;
  const padding = 28;
  if (!points.length) {
    points = [0, 0, 0, 0, 0];
  }
  const minScore = -2;
  const maxScore = 2;
  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;
  const step = innerWidth / (points.length - 1 || 1);

  const coords = points.map((value, idx) => {
    const x = padding + step * idx;
    const y =
      padding +
      innerHeight -
      ((value - minScore) / (maxScore - minScore)) * innerHeight;
    return { x, y };
  });

  const path = buildSmoothPath(coords);
  const areaPath = `${path} L ${padding + innerWidth} ${
    padding + innerHeight
  } L ${padding} ${padding + innerHeight} Z`;

  return `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#ffffff" stroke="#e2e8f0" />
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding - 10}" />
      <line x1="${padding}" y1="${height - padding - 10}" x2="${width - padding}" y2="${height - padding - 10}" />
      <line x1="${padding}" y1="${padding + innerHeight / 4}" x2="${width - padding}" y2="${padding + innerHeight / 4}" />
      <line x1="${padding}" y1="${padding + innerHeight / 2}" x2="${width - padding}" y2="${padding + innerHeight / 2}" />
      <line x1="${padding}" y1="${padding + (innerHeight * 3) / 4}" x2="${width - padding}" y2="${padding + (innerHeight * 3) / 4}" />
    </g>
    <path d="${areaPath}" fill="rgba(99,102,241,0.12)" />
    <path d="${path}" fill="none" stroke="${BRAND.purple}" stroke-width="3" />
    ${coords
      .map(
        (point) =>
          `<circle cx="${point.x}" cy="${point.y}" r="4" fill="${BRAND.purple}" />`,
      )
      .join("\n")}
    <text x="${padding - 6}" y="${padding - 8}" font-size="10" fill="#64748b">+2</text>
    <text x="${padding - 4}" y="${padding + innerHeight / 2 - 8}" font-size="10" fill="#64748b">0</text>
    <text x="${padding - 6}" y="${height - padding - 2}" font-size="10" fill="#64748b">-2</text>
    <text x="${padding}" y="${height - 2}" font-size="10" fill="#64748b">Older → Recent</text>
  </svg>
  `;
};

const buildBarChartSvg = (summaryCounts) => {
  const width = 520;
  const height = 180;
  const padding = 24;
  const emotions = ["happy", "neutral", "sad", "angry", "fear"];
  const values = emotions.map((e) => summaryCounts[e] || 0);
  const max = Math.max(1, ...values);
  const barGap = 14;
  const barWidth = (width - padding * 2 - barGap * (emotions.length - 1)) /
    emotions.length;

  const bars = values
    .map((value, idx) => {
      const barHeight = (value / max) * (height - padding * 2 - 24);
      const x = padding + idx * (barWidth + barGap);
      const y = height - padding - barHeight - 18;
      const color = emotionColor(emotions[idx]);
      return `
        <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="6" fill="${color}" />
        <text x="${x + barWidth / 2}" y="${height - padding + 2}" font-size="10" text-anchor="middle" fill="#64748b">${emotions[idx]}</text>
      `;
    })
    .join("\n");

  return `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#ffffff" stroke="#e2e8f0" />
    <line x1="${padding}" y1="${height - padding - 12}" x2="${width - padding}" y2="${height - padding - 12}" stroke="#e2e8f0" />
    ${bars}
  </svg>
  `;
};

const buildVolatilitySvg = (points) => {
  const width = 520;
  const height = 180;
  const padding = 28;
  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;
  if (!points.length) points = [0, 0, 0, 0, 0];
  const max = Math.max(1, ...points);
  const step = innerWidth / (points.length - 1 || 1);

  const coords = points.map((value, idx) => {
    const x = padding + step * idx;
    const y = padding + innerHeight - (value / max) * innerHeight;
    return { x, y };
  });
  const path = buildSmoothPath(coords);

  return `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#ffffff" stroke="#e2e8f0" />
    <path d="${path}" fill="none" stroke="#f59e0b" stroke-width="3" />
    ${coords
      .map(
        (point) =>
          `<circle cx="${point.x}" cy="${point.y}" r="3.5" fill="#f59e0b" />`,
      )
      .join("\n")}
    <text x="${padding - 6}" y="${padding - 8}" font-size="10" fill="#64748b">High</text>
    <text x="${padding - 6}" y="${height - padding - 2}" font-size="10" fill="#64748b">Low</text>
  </svg>
  `;
};

const buildScoreCards = (average, entries) => {
  const count = entries.length;
  const lastScore = entries.length ? emotionScore(entries[0].rawEmotion) : 0;
  const label =
    average >= 0.6 ? "Positive trend" : average >= 0 ? "Stable trend" : "Lower trend";
  return `
    <div class="metrics">
      <div class="metric-card">
        <p>Average score</p>
        <h3>${average.toFixed(2)}</h3>
      </div>
      <div class="metric-card">
        <p>Latest score</p>
        <h3>${lastScore.toFixed(2)}</h3>
      </div>
      <div class="metric-card">
        <p>Check-ins</p>
        <h3>${count}</h3>
      </div>
      <div class="metric-card">
        <p>Status</p>
        <h3>${label}</h3>
      </div>
    </div>
  `;
};

const buildReportHtml = ({ elder, caregiver, entries, summaryCounts, average }) => {
  const trendPoints = entries.slice().reverse().map((entry) => emotionScore(entry.rawEmotion));
  const trendSvg = buildLineChartSvg(trendPoints);
  const distributionSvg = buildBarChartSvg(summaryCounts);
  const volatilityPoints = entries
    .slice()
    .reverse()
    .map((entry, idx, arr) => {
      if (idx === 0) return 0;
      return Math.abs(
        emotionScore(entry.rawEmotion) - emotionScore(arr[idx - 1].rawEmotion),
      );
    });
  const volatilitySvg = buildVolatilitySvg(volatilityPoints);
  const metricCards = buildScoreCards(average, entries);
  const recentRows = entries.slice(0, 5).map((entry) => `
    <tr>
      <td>${new Date(entry.createdAt).toLocaleDateString()}</td>
      <td>${entry.rawEmotion}</td>
      <td>${Math.round((entry.confidence || 0) * 100)}%</td>
    </tr>
  `).join("");

  const caregiverRows = caregiver
    ? `
      <tr><td>Name</td><td>${caregiver.name}</td></tr>
      <tr><td>Email</td><td>${caregiver.email}</td></tr>
      <tr><td>Phone</td><td>${caregiver.phone || "N/A"}</td></tr>
    `
    : `
      <tr><td>Status</td><td>Not linked</td></tr>
    `;

  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        @page { size: A4; margin: 40px; }
        body { font-family: "Inter", Arial, sans-serif; color: ${BRAND.dark}; font-size: 12px; }
        .title { text-align: center; font-size: 24px; font-weight: 700; margin: 12px 0 6px; }
        .brand { color: ${BRAND.purple}; font-size: 22px; font-weight: 700; }
        .subtitle { text-align: left; color: ${BRAND.muted}; font-size: 13px; margin-top: 6px; }
        .divider { height: 2px; background: ${BRAND.line}; margin: 10px 0 20px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .card { background: white; border: 1px solid ${BRAND.line}; border-radius: 14px; padding: 16px; }
        .card-title { font-size: 14px; font-weight: 600; color: ${BRAND.dark}; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        td { padding: 6px 8px; border-bottom: 1px solid ${BRAND.line}; }
        td:first-child { color: ${BRAND.muted}; width: 38%; }
        .summary { margin-top: 18px; }
        .summary p { margin: 8px 0; }
        .chart-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 18px; }
        .chart-row.three { grid-template-columns: 1fr 1fr; }
        .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 14px; }
        .metric-card { background: ${BRAND.soft}; border-radius: 12px; padding: 14px; text-align: center; }
        .metric-card p { margin: 0; font-size: 12px; color: ${BRAND.muted}; }
        .metric-card h3 { margin: 6px 0 0; font-size: 16px; color: ${BRAND.dark}; }
        .disclaimer { margin-top: 20px; font-size: 11px; color: ${BRAND.muted}; }
        .page-break { page-break-before: always; }
      </style>
    </head>
    <body>
      <div class="brand">Moodly</div>
      <div class="title">Emotional Well-being Report</div>
      <div class="divider"></div>
      <div class="subtitle">Date: ${new Date().toLocaleDateString()}</div>

      <div class="grid" style="margin-top: 16px;">
        <div class="card">
          <div class="card-title">Elder Details</div>
          <table>
            <tr><td>Name</td><td>${elder.name}</td></tr>
            <tr><td>Email</td><td>${elder.email}</td></tr>
            <tr><td>Date of Birth</td><td>${new Date(elder.dob).toLocaleDateString()}</td></tr>
            <tr><td>Age</td><td>${calcAge(elder.dob)}</td></tr>
            <tr><td>Gender</td><td>${elder.gender}</td></tr>
            <tr><td>Phone</td><td>${elder.phone}</td></tr>
            <tr><td>Address</td><td>${elder.address}</td></tr>
          </table>
        </div>
        <div class="card">
          <div class="card-title">Caregiver Details</div>
          <table>
            ${caregiverRows}
          </table>
        </div>
      </div>

      <div class="summary">
        <div class="card">
          <div class="card-title">Snapshot Summary</div>
          <p style="color: ${BRAND.muted}; font-size: 12px;">Check-ins used: ${entries.length} • Average score: ${average.toFixed(2)}</p>
          <p style="font-size: 13px;">${buildSummaryText(average, entries)}</p>
          ${metricCards}
        </div>
      </div>

      <div class="chart-row">
        <div class="card">
          <div class="card-title">Mood trend (last 30 check-ins)</div>
          ${trendSvg}
        </div>
        <div class="card">
          <div class="card-title">Emotion distribution (last 30)</div>
          ${distributionSvg}
        </div>
      </div>

      <div class="chart-row">
        <div class="card">
          <div class="card-title">Emotional volatility (day-to-day change)</div>
          ${volatilitySvg}
        </div>
        <div class="card">
          <div class="card-title">AI mood analysis</div>
          <p style="font-size: 13px; color: ${BRAND.dark};">
            ${buildSummaryText(average, entries)}
          </p>
          <p style="font-size: 12px; color: ${BRAND.muted}; margin-top: 8px;">
            This analysis highlights visible expression patterns only. It does not diagnose mood or mental health.
          </p>
        </div>
      </div>

      <div class="card" style="margin-top: 18px;">
        <div class="card-title">General guidance</div>
        <ul style="font-size: 12px; color: ${BRAND.muted}; margin: 0; padding-left: 18px;">
          <li>Facial expressions are helpful signals but do not always match internal feelings.</li>
          <li>Lighting, camera angle, and cultural expression styles can affect results.</li>
          <li>Look for patterns over time rather than single-day changes.</li>
          <li>Consider gentle check-ins and supportive conversations if patterns shift.</li>
        </ul>
      </div>

      <div class="card" style="margin-top: 18px;">
        <div class="card-title">Recent check-ins (last 5)</div>
        <table>
          <tr>
            <td>Date</td>
            <td>Expression</td>
            <td>Confidence</td>
          </tr>
          ${recentRows || "<tr><td colspan=\"3\">No check-ins available</td></tr>"}
        </table>
      </div>

      <div class="disclaimer">
        This report reflects observed facial expressions and trends. It is not a medical diagnosis.
      </div>

      <div class="page-break"></div>

      <div class="card" style="margin-top: 10px;">
        <div class="card-title">How to read this report</div>
        <p style="font-size: 12px; color: ${BRAND.dark};">
          This report summarizes visible facial expressions captured during daily check-ins.
          It does not measure internal feelings, and it should not be used as a diagnosis.
        </p>
      </div>

      <div class="card" style="margin-top: 14px;">
        <div class="card-title">Score definitions (detailed)</div>
        <ul style="font-size: 12px; color: ${BRAND.muted}; margin: 0; padding-left: 18px;">
          <li><strong>Emotion scores:</strong> Each expression is mapped to a score for trends. Happy = +2, Neutral = 0, Sad = -1, Angry/Fear = -2.</li>
          <li><strong>Average score:</strong> The mean of all scores in the last 30 check-ins. Positive values lean uplifted; negative values lean lower.</li>
          <li><strong>Latest score:</strong> The most recent check-in score. This is a single-day snapshot and should not be over‑interpreted.</li>
          <li><strong>Trend score:</strong> A weighted recent average (last 7 check-ins) used to highlight short‑term movement.</li>
          <li><strong>Volatility:</strong> Day-to-day change between adjacent check-ins. Higher volatility means larger swings.</li>
        </ul>
      </div>

      <div class="card" style="margin-top: 14px;">
        <div class="card-title">Guidance for caregivers and elders</div>
        <ul style="font-size: 12px; color: ${BRAND.muted}; margin: 0; padding-left: 18px;">
          <li>Use this report to support conversations, not to make conclusions about mental health.</li>
          <li>Patterns over time are more meaningful than a single day.</li>
          <li>Lighting, camera angle, and cultural expression styles can affect the results.</li>
          <li>If you are concerned, consider a gentle check-in with family or a healthcare professional.</li>
        </ul>
      </div>

      <div class="card" style="margin-top: 14px;">
        <div class="card-title">Glossary</div>
        <ul style="font-size: 12px; color: ${BRAND.muted}; margin: 0; padding-left: 18px;">
          <li><strong>Expression signal:</strong> The visible facial cues detected in a selfie.</li>
          <li><strong>Baseline:</strong> Your typical pattern based on recent check-ins.</li>
          <li><strong>Trend window:</strong> The recent period used for short-term comparisons (7 check-ins).</li>
          <li><strong>Distribution:</strong> The mix of expressions in the last 30 check-ins.</li>
        </ul>
      </div>

      <div class="card" style="margin-top: 14px;">
        <div class="card-title">Frequently asked questions</div>
        <div style="font-size: 12px; color: ${BRAND.muted};">
          <p><strong>Is this diagnosing mood or depression?</strong> No. The system only observes facial expressions and patterns over time.</p>
          <p><strong>Why can today look different?</strong> Lighting, camera position, or a brief facial expression can affect the reading.</p>
          <p><strong>How often should I check in?</strong> Once per day is ideal to build a consistent trend.</p>
        </div>
      </div>

      <div class="card" style="margin-top: 14px;">
        <div class="card-title">Suggested next steps</div>
        <ul style="font-size: 12px; color: ${BRAND.muted}; margin: 0; padding-left: 18px;">
          <li>If you see a downward trend, consider a gentle call or visit.</li>
          <li>Encourage consistent check-ins for clearer trend accuracy.</li>
          <li>Use this report to start supportive, non-judgmental conversations.</li>
        </ul>
      </div>
    </body>
  </html>
  `;
};

router.get("/report", auth, async (req, res) => {
  try {
    if (req.user.role !== "elder") {
      return res.status(403).json({ error: "Access denied" });
    }

    const elder = await User.findById(req.user.userId);
    const caregiver = elder?.linkedCaregiverId
      ? await User.findById(elder.linkedCaregiverId)
      : null;

    if (!elder) {
      return res.status(404).json({ error: "User not found" });
    }

    const entries = await Emotion.find({ userId: elder._id })
      .sort({ createdAt: -1 })
      .limit(30);

    const scores = entries.map((e) => emotionScore(e.rawEmotion));
    const average = scores.length
      ? scores.reduce((sum, v) => sum + v, 0) / scores.length
      : 0;

    const summaryCounts = entries.reduce((acc, entry) => {
      acc[entry.rawEmotion] = (acc[entry.rawEmotion] || 0) + 1;
      return acc;
    }, {});

    const html = buildReportHtml({
      elder,
      caregiver,
      entries,
      summaryCounts,
      average,
    });

    let puppeteer;
    try {
      puppeteer = require("puppeteer");
    } catch (err) {
      return res.status(500).json({ error: "Puppeteer not installed" });
    }

    const browser = await puppeteer.launch({
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: `<div></div>`,
      footerTemplate: `
        <div style="width:100%; font-size:10px; padding:0 24px; color:#94a3b8; display:flex; justify-content:flex-end;">
          <span>Page <span class="pageNumber"></span> / <span class="totalPages"></span></span>
        </div>
      `,
      margin: { top: "22mm", right: "15mm", bottom: "25mm", left: "15mm" },
    });
    await browser.close();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=elder-report.pdf",
    );
    res.send(pdfBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate report" });
  }
});

module.exports = router;
