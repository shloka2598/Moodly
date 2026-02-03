import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_ENDPOINTS } from "../config/api";
import AcceptLink from "../components/AcceptLink";
import ElderSidebar from "../components/elder/ElderSidebar";
import ElderHome from "../components/elder/ElderHome";
import ElderCamera from "../components/elder/ElderCamera";
import ElderPreview from "../components/elder/ElderPreview";
import ElderResult from "../components/elder/ElderResult";
import ElderLoadingOverlay from "../components/elder/ElderLoadingOverlay";

const SUGGESTIONS = [
  "Drink a glass of water",
  "Take a short walk",
  "Call someone you like",
];

const formatDateKey = (date) => date.toISOString().slice(0, 10);

function Elder() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const [mode, setMode] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);

  const [streak, setStreak] = useState(0);
  const [doneToday, setDoneToday] = useState(false);

  const isLinked = Boolean(user?.linkedCaregiverId);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const dataURLtoFile = (dataUrl, filename) => {
    const arr = dataUrl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new File([u8arr], filename, { type: mime });
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);

    ctx.drawImage(video, 0, 0);

    const dataUrl = canvas.toDataURL("image/jpeg");

    ctx.setTransform(1, 0, 0, 1, 0, 0);

    stopCamera();
    setImage(dataUrl);
    setMode("preview");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      alert("Please upload a JPG, PNG, or WEBP image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      setMode("preview");
    };
    reader.readAsDataURL(file);
  };

  const updateCheckinStreak = () => {
    const todayKey = formatDateKey(new Date());
    const yesterdayKey = formatDateKey(
      new Date(Date.now() - 24 * 60 * 60 * 1000),
    );

    const lastDate = localStorage.getItem("elderLastCheckinDate");
    const prevStreak = parseInt(
      localStorage.getItem("elderCheckinStreak") || "0",
      10,
    );

    let nextStreak = 1;

    if (lastDate === todayKey) {
      nextStreak = Number.isNaN(prevStreak) || prevStreak < 1 ? 1 : prevStreak;
    } else if (lastDate === yesterdayKey) {
      nextStreak = (Number.isNaN(prevStreak) ? 0 : prevStreak) + 1;
    }

    localStorage.setItem("elderLastCheckinDate", todayKey);
    localStorage.setItem("elderCheckinStreak", String(nextStreak));

    setStreak(nextStreak);
    setDoneToday(true);
  };

  const submitPhoto = async () => {
    setLoading(true);

    try {
      const file = dataURLtoFile(image, "selfie.jpg");

      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch(API_ENDPOINTS.ELDER_SELFIE_UPLOAD, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const text = await res.text();

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Response is not valid JSON");
      }

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setResult({
        rawEmotion: data.emotion.rawEmotion,
        confidence: data.emotion.confidence,
        category: data.emotion.category,
        activities: data.activities || [],
        metrics: data.metrics || null,
      });
      updateCheckinStreak();
      setMode("result");
    } catch (err) {
      console.error("UPLOAD ERROR:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = async () => {
    if (reportLoading) return;
    try {
      setReportLoading(true);
      const res = await fetch(API_ENDPOINTS.ELDER_REPORT, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to download report");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "elder-report.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Could not download report. Please try again.");
    } finally {
      setReportLoading(false);
    }
  };

  useEffect(() => {
    const todayKey = formatDateKey(new Date());
    const lastDate = localStorage.getItem("elderLastCheckinDate");
    const storedStreak = parseInt(
      localStorage.getItem("elderCheckinStreak") || "0",
      10,
    );

    setStreak(Number.isNaN(storedStreak) ? 0 : storedStreak);
    setDoneToday(lastDate === todayKey);

    return () => stopCamera();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <ElderSidebar
        isLinked={isLinked}
        activeSection={mode}
        sidebarOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((open) => !open)}
        onHome={() => {
          stopCamera();
          setMode("home");
        }}
        onTakeSelfie={() => {
          if (!isLinked) return;
          setMode("camera");
          startCamera();
        }}
        onLogout={() => {
          logout();
          navigate("/");
        }}
      />

      <main className="flex-1 p-12">
        {loading && (
          <ElderLoadingOverlay
            message="Analyzing your photo"
            subtext="This takes just a moment. We are preparing your gentle snapshot."
          />
        )}

        {reportLoading && (
          <ElderLoadingOverlay
            message="Preparing your report"
            subtext="We are generating your PDF with the latest details."
          />
        )}
        {!isLinked ? (
          <>
            <p className="text-gray-600 mt-4 pb-4">
              Before you can send a daily check-in, please connect with your
              family member using the code they shared.
            </p>
            <div className="mb-8">
              <AcceptLink />
            </div>
          </>
        ) : (
          <>
            {mode === "home" && (
              <ElderHome
                user={user}
                isLinked={isLinked}
                doneToday={doneToday}
                streak={streak}
                onTakeSelfie={() => {
                  setMode("camera");
                  startCamera();
                }}
                onOpenFilePicker={() => fileInputRef.current?.click()}
                onFileUpload={handleFileUpload}
                fileInputRef={fileInputRef}
                onCallCaregiver={() =>
                  alert("Call feature will be available soon.")
                }
                onDownloadReport={downloadReport}
                reportLoading={reportLoading}
                suggestions={SUGGESTIONS}
              />
            )}

            {mode === "camera" && (
              <ElderCamera
                videoRef={videoRef}
                onCapture={capturePhoto}
                onCancel={() => {
                  stopCamera();
                  setMode("home");
                }}
              />
            )}

            {mode === "preview" && (
              <ElderPreview
                image={image}
                onRetake={() => {
                  setImage(null);
                  setMode("home");
                }}
                onSubmit={submitPhoto}
                loading={loading}
              />
            )}

            {mode === "result" && result && (
              <ElderResult
                result={result}
                onDone={() => {
                  setImage(null);
                  setResult(null);
                  setMode("home");
                }}
                onDownloadReport={downloadReport}
                reportLoading={reportLoading}
              />
            )}
          </>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </main>
    </div>
  );
}

export default Elder;
