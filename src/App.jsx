import { useEffect, useMemo, useState } from "react";
import { fetchCameras, updateCameraStatus } from "./api/cameraApi";
import Header from "./components/Header";
import CameraTable from "./components/CameraTable";
import Pagination from "./components/Pagination";

export default function App() {
  const [cameras, setCameras] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  /* ---------------- FETCH DATA ---------------- */

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetchCameras();
        setCameras(res?.data?.data?.cameras || []);
      } catch (err) {
        console.error("Failed to fetch cameras", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  /* ---------------- UNIQUE LOCATIONS ---------------- */

  const locations = useMemo(() => {
    const unique = new Set(cameras.map((c) => c.location));
    return ["All", ...unique];
  }, [cameras]);

  /* ---------------- FILTERING ---------------- */

  const filteredData = useMemo(() => {
    return cameras
      .filter((cam) =>
        cam.name.toLowerCase().includes(search.toLowerCase())
      )
      .filter((cam) =>
        locationFilter === "All"
          ? true
          : cam.location === locationFilter
      )
      .filter((cam) =>
        statusFilter === "All"
          ? true
          : cam.status === statusFilter
      );
  }, [cameras, search, locationFilter, statusFilter]);

  /* ---------------- PAGINATION ---------------- */

  const totalPages = Math.ceil(
    filteredData.length / ITEMS_PER_PAGE
  );

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  /* ---------------- ACTIONS ---------------- */

 const handleDelete = (id) => {
  if (window.confirm("Are you sure you want to delete this camera?")) {
    setCameras((prev) =>
      prev.filter((cam) => cam.id !== id)
    );
  }
};


const handleToggle = async (id, currentStatus) => {
  try {
    const newStatus =
      currentStatus === "active"
        ? "Inactive"
        : "Active";

    // 1️⃣ Call update API
    await updateCameraStatus({
      id,
      status: newStatus,
    });

    // 2️⃣ Immediately re-fetch latest data
    const refreshed = await fetchCameras();

    setCameras(
      refreshed?.data?.data?.cameras || []
    );

  } catch (error) {
    console.error("Status update failed:", error);
  }
};






  /* ---------------- LOADING STATE ---------------- */

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header />

      <div className="max-w-[1280px] mx-auto px-10 py-8">
        <h1 className="text-[22px] font-semibold text-gray-900">
          Cameras
        </h1>
        <p className="text-sm text-gray-500 mt-1 mb-6">
          Manage your cameras here.
        </p>

        {/* Filters + Search */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-3">
            {/* Location Filter */}
            <select
              value={locationFilter}
              onChange={(e) => {
                setLocationFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-9 px-4 text-sm border border-gray-300 rounded-md bg-white"
            >
              {locations.map((loc) => (
                <option key={loc}>{loc}</option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="h-9 px-4 text-sm border border-gray-300 rounded-md bg-white"
            >
              <option value="All">Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="h-9 w-64 px-4 text-sm border border-gray-300 rounded-md bg-white"
          />
        </div>

        {/* Table */}
        <CameraTable
          data={paginatedData}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredData.length}
          itemsPerPage={ITEMS_PER_PAGE}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}
