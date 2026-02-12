export default function StatusChip({ status }) {
  const style =
    status === "active"
      ? "bg-green-100 text-green-700"
      : status === "inactive"
      ? "bg-gray-200 text-gray-600"
      : "bg-yellow-100 text-yellow-700";

  return (
    <span
      className={`px-3 py-[5px] text-xs font-medium rounded-md capitalize ${style}`}
    >
      {status}
    </span>
  );
}
