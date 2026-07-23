import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/admin");
  }

  return (
    <div className="w-64 h-screen bg-blue-900 text-white p-6 flex flex-col">
      <div>
        <h2 className="text-2xl font-bold mb-10">
          UMA Admin
        </h2>

        <ul className="space-y-5">
          <li>Dashboard</li>
          <li>Packages</li>
          <li>Bookings</li>
          <li>Messages</li>
          <li>Gallery</li>
          <li>Settings</li>
        </ul>
      </div>

      <button
        onClick={handleLogout}
        className="mt-auto bg-red-500 hover:bg-red-600 py-3 rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}