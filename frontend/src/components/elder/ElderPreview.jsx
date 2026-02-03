function ElderPreview({ image, onRetake, onSubmit, loading }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-semibold mb-2">Review photo</h2>
      <p className="text-sm text-gray-600 mb-6">
        If you feel good about it, submit to finish today’s check-in.
      </p>

      <div className="relative">
        <div className="absolute inset-0 rounded-3xl border-4 border-indigo-100 pointer-events-none" />
        <img src={image} alt="Preview" className="w-full rounded-3xl mb-6" />
      </div>

      <div className="flex gap-4">
        <button
          onClick={onRetake}
          className="flex-1 bg-gray-100 py-4 rounded-full"
        >
          Retake
        </button>

        <button
          onClick={onSubmit}
          disabled={loading}
          className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-full disabled:opacity-50"
        >
          {loading ? "Analyzing…" : "Use this photo"}
        </button>
      </div>
    </div>
  );
}

export default ElderPreview;
