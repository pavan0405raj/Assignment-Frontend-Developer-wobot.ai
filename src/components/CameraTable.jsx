import StatusChip from "./StatusChip";
import HealthCell from "./HealthCell";

export default function CameraTable({
    data,
    onDelete,
    onToggle,
}) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-[#F8F9FB] border-b border-gray-200 text-xs font-medium text-gray-500 uppercase tracking-wide">
                    <tr>
                        <th className="px-6 py-4 text-left">
                            <input type="checkbox" />
                        </th>
                        <th className="px-6 py-4 text-left">Name</th>
                        <th className="px-6 py-4 text-left">Health</th>
                        <th className="px-6 py-4 text-left">Location</th>
                        <th className="px-6 py-4 text-left">Recorder</th>
                        <th className="px-6 py-4 text-left">Tasks</th>
                        <th className="px-6 py-4 text-left">Status</th>
                        <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((cam) => (
                        <tr
                            key={cam.id}
                            className="border-b border-gray-200 hover:bg-[#F7F9FC]"
                        >
                            <td className="px-6 py-[18px]">
                                <input type="checkbox" />
                            </td>

                            <td className="px-6 py-[18px]">
                                <div className="flex items-start gap-3">
                                    <div
                                        className={`w-2.5 h-2.5 rounded-full mt-2 ${cam.status === "active"
                                            ? "bg-green-500"
                                            : cam.status === "inactive"
                                                ? "bg-gray-400"
                                                : "bg-yellow-500"
                                            }`}
                                    />
                                    <div>
                                        <div className="font-medium text-gray-900">
                                            {cam.name}
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            {cam.ip_address}
                                        </div>
                                    </div>
                                </div>
                            </td>

                            <td className="px-6 py-[18px]">
                                <HealthCell camera={cam} />
                            </td>


                            <td className="px-6 py-[18px] text-gray-600">
                                {cam.location}
                            </td>

                            <td className="px-6 py-[18px] text-gray-600">
                                {cam.model}
                            </td>

                            <td className="px-6 py-[18px] text-gray-600">
                                N/A
                            </td>

                            <td className="px-6 py-[18px]">
                                <StatusChip status={cam.status} />
                            </td>

                            <td className="px-6 py-[18px] text-center">
                                <div className="flex justify-center gap-5 text-gray-400">

                                    {/* Toggle Button */}
                                    <button
                                        onClick={() => onToggle(cam.id, cam.status)}
                                        className="hover:text-blue-600 transition"
                                    >
                                        <svg
                                            width="18"
                                            height="18"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M4 4v6h6M20 20v-6h-6M20 8a8 8 0 00-14-2M4 16a8 8 0 0014 2" />
                                        </svg>
                                    </button>

                                    {/* Delete Button (Frontend Only) */}
                                    <button
                                        onClick={() => onDelete(cam.id)}
                                        className="hover:text-red-500 transition"
                                    >
                                        <svg
                                            width="18"
                                            height="18"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M6 6l12 12M6 18L18 6" />
                                        </svg>
                                    </button>

                                </div>
                            </td>


                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
