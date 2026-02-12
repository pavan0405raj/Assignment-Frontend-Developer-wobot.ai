export default function HealthCell({ camera }) {
  const { status, resolution, last_updated } = camera;

  /* -------- Cloud Color -------- */
  const cloudColor =
    status === "active"
      ? "text-green-500"
      : status === "inactive"
      ? "text-gray-400"
      : "text-orange-500";

  /* -------- Resolution Grade -------- */
  const resolutionGrade =
    resolution === "4K"
      ? "A"
      : resolution === "1080p"
      ? "B"
      : "C";

  const resolutionColor =
    resolutionGrade === "A"
      ? "border-green-500 text-green-600"
      : resolutionGrade === "B"
      ? "border-orange-400 text-orange-500"
      : "border-gray-300 text-gray-500";

  /* -------- Recorder Grade Based on last_updated -------- */
  const lastUpdateDate = new Date(last_updated);
  const now = new Date();
  const diffHours =
    (now - lastUpdateDate) / (1000 * 60 * 60);

  let recorderGrade = "A";

  if (diffHours > 48) recorderGrade = "C";
  else if (diffHours > 24) recorderGrade = "B";

  const recorderColor =
    recorderGrade === "A"
      ? "border-green-500 text-green-600"
      : recorderGrade === "B"
      ? "border-orange-400 text-orange-500"
      : "border-gray-300 text-gray-500";

  return (
    <div className="flex items-center gap-3 text-gray-400">
      {/* Cloud Icon */}
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        className={cloudColor}
      >
        <path d="M16 16a4 4 0 10-7.9 1H7a4 4 0 000 8h9a4 4 0 000-8z" />
      </svg>

      {/* Resolution Badge */}
      <div
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-medium ${resolutionColor}`}
      >
        {resolutionGrade}
      </div>

      {/* Recorder Icon */}
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        className="text-gray-400"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" />
      </svg>

      {/* Recorder Badge */}
      <div
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-medium ${recorderColor}`}
      >
        {recorderGrade}
      </div>
    </div>
  );
}
