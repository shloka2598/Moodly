function ElderCamera({ videoRef, onCapture, onCancel }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-semibold mb-2">Take a photo</h2>
      <p className="text-sm text-gray-600 mb-6">
        Make sure your face is centered and well lit.
      </p>

      <div className="relative">
        <div className="absolute inset-0 rounded-3xl border-4 border-indigo-200 pointer-events-none" />
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full rounded-3xl bg-black mb-6 scale-x-[-1]"
        />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
          Align your face inside the frame
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onCapture}
          className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-full"
        >
          Capture
        </button>

        <button
          onClick={onCancel}
          className="flex-1 bg-gray-100 py-4 rounded-full"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ElderCamera;
