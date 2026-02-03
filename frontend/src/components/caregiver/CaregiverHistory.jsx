function CaregiverHistory({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="text-gray-500 text-sm">
        No emotional check-ins recorded yet.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Check-in history
      </h2>

      <div className="space-y-4 max-h-[520px] overflow-y-auto pr-2">
        {entries.map((e) => (
          <div
            key={e._id}
            className="flex justify-between items-center border-b pb-4 last:border-b-0"
          >
            <div>
              <p className="font-medium text-gray-900 capitalize">
                {e.rawEmotion}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(e.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500"
                  style={{
                    width: `${Math.round(e.confidence * 100)}%`,
                  }}
                />
              </div>
              <span className="text-sm text-gray-600">
                {Math.round(e.confidence * 100)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CaregiverHistory;
