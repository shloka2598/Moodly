import ElderSuggestions from "./ElderSuggestions";

function ElderHome({
  user,
  isLinked,
  doneToday,
  streak,
  onTakeSelfie,
  onOpenFilePicker,
  onFileUpload,
  fileInputRef,
  onCallCaregiver,
  onDownloadReport,
  reportLoading,
  suggestions,
}) {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">
          Hello{user?.name ? `, ${user.name}` : ""}
        </h1>
        <p className="text-gray-600">
          One daily photo helps your family stay gently connected.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-sm text-gray-500">Today’s check-in</p>
            <p className="text-lg font-semibold text-gray-900">
              {doneToday ? "Completed" : "Not done yet"}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              A quick selfie helps build a gentle emotional pattern.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full border-4 border-indigo-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xl font-semibold text-indigo-600">
                  {streak}
                </div>
                <div className="text-xs text-gray-500">day streak</div>
              </div>
            </div>

            <div className="text-sm text-gray-600">
              {streak > 0
                ? "Nice work keeping a routine."
                : "Your streak will start after your first check-in."}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={onTakeSelfie}
            disabled={!isLinked}
            className={`w-full py-4 rounded-full text-white ${
              isLinked
                ? "bg-indigo-500 hover:bg-indigo-600"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Take today’s selfie
          </button>

          <button
            onClick={onOpenFilePicker}
            disabled={!isLinked}
            className={`w-full py-4 rounded-full ${
              isLinked
                ? "bg-gray-100 hover:bg-gray-200"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Upload from device
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={onFileUpload}
          />
        </div>

        <div className="flex items-center justify-between bg-indigo-50 rounded-xl p-4">
          <div>
            <p className="text-sm font-medium text-indigo-700">
              Need a friendly voice?
            </p>
            <p className="text-xs text-indigo-600">
              Reach your caregiver with one tap.
            </p>
          </div>
          <button
            onClick={onCallCaregiver}
            disabled={!isLinked}
            className={`px-4 py-2 rounded-full text-sm ${
              isLinked
                ? "bg-indigo-500 text-white hover:bg-indigo-600"
                : "bg-indigo-100 text-indigo-300 cursor-not-allowed"
            }`}
          >
            Call caregiver
          </button>
        </div>
      </div>

      <ElderSuggestions suggestions={suggestions} />

      <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Your PDF report
          </h3>
          <p className="text-sm text-gray-600">
            Download a printable summary of your recent check-ins and trends.
          </p>
        </div>
        <button
          onClick={onDownloadReport}
          disabled={reportLoading}
          className="px-6 py-3 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white disabled:opacity-60"
        >
          {reportLoading ? "Preparing report…" : "Download report"}
        </button>
      </div>
    </div>
  );
}

export default ElderHome;
