export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  setCurrentPage,
}) {
  return (
    <div className="flex justify-end items-center gap-6 px-6 py-4 text-sm text-gray-600">
      <span>
        {(currentPage - 1) * itemsPerPage + 1}–
        {Math.min(currentPage * itemsPerPage, totalItems)} of{" "}
        {totalItems}
      </span>

      <div className="flex gap-4">
        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage((p) => p - 1)
          }
        >
          ‹
        </button>

        <button
          disabled={currentPage === totalPages}
          onClick={() =>
            setCurrentPage((p) => p + 1)
          }
        >
          ›
        </button>
      </div>
    </div>
  );
}
