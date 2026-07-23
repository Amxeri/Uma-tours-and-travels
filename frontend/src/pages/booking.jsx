import { useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";

export default function Booking() {
  const location = useLocation();

  const packageName = location.state?.packageName || "";

  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    phone: "",
    package_name: packageName,
    travelers: 1,
    travel_date: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post("/bookings/", formData);

      alert("Booking submitted successfully!");

      setFormData({
        customer_name: "",
        email: "",
        phone: "",
        package_name: packageName,
        travelers: 1,
        travel_date: "",
      });

    } catch (error) {
      console.error(error);
      alert("Booking failed.");
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">

      <h1 className="text-4xl font-bold text-blue-700 mb-10">
        Book Your Tour
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          name="customer_name"
          placeholder="Full Name"
          className="w-full border p-3 rounded-lg"
          value={formData.customer_name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          className="w-full border p-3 rounded-lg"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          name="package_name"
          className="w-full border p-3 rounded-lg"
          value={formData.package_name}
          readOnly
        />

        <input
          type="number"
          name="travelers"
          className="w-full border p-3 rounded-lg"
          value={formData.travelers}
          onChange={handleChange}
        />

        <input
          type="date"
          name="travel_date"
          className="w-full border p-3 rounded-lg"
          value={formData.travel_date}
          onChange={handleChange}
        />

        <button
          className="bg-blue-700 text-white px-8 py-3 rounded-lg"
        >
          Confirm Booking
        </button>

      </form>

    </div>
  );
}