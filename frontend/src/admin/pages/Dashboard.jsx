import BookingManager from "../components/BookingManager";
import { useState,useEffect } from "react";
import Sidebar from "../components/Sidebar";
import PackageManager from "../components/PackageManager";
import PackageList from "../components/PackageList";
import api from "../../services/api";
import MessageManager from "../components/MessageManager";

export default function Dashboard() {
  const [editingPackage, setEditingPackage] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [packageCount, setPackageCount] = useState(0);

  function refreshPackages() {
    setRefresh(!refresh);
  }

  async function loadPackageCount() {
  try {
    const response = await api.get("/packages/");
    setPackageCount(response.data.length);
  } catch (error) {
    console.error(error);
  }
}

useEffect(() => {
  loadPackageCount();
}, [refresh]);

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-10">
          Dashboard
        </h1>

        <div className="grid md:grid-cols-4 gap-8">

         <div className="bg-white rounded-xl shadow p-8">
  <div className="text-4xl">📦</div>

  <h2 className="text-gray-500 mt-4">
    Packages
  </h2>

  <p className="text-5xl font-bold text-blue-700">
    {packageCount}
  </p>
</div>

          <div className="bg-white shadow rounded-xl p-8">
            <h2 className="text-gray-500">Bookings</h2>
            <p className="text-5xl font-bold text-orange-500 mt-4">12</p>
          </div>

          <div className="bg-white shadow rounded-xl p-8">
            <h2 className="text-gray-500">Messages</h2>
            <p className="text-5xl font-bold text-green-600 mt-4">7</p>
          </div>

          <div className="bg-white shadow rounded-xl p-8">
            <h2 className="text-gray-500">Revenue</h2>
            <p className="text-4xl font-bold text-purple-600 mt-4">₹0</p>
          </div>

        </div>
        <BookingManager />
        <MessageManager />

        <PackageManager
          editingPackage={editingPackage}
          refreshPackages={refreshPackages}
          setEditingPackage={setEditingPackage}
        />

        <PackageList
          refresh={refresh}
          setEditingPackage={setEditingPackage}
        />

      </div>

    </div>
  );
}