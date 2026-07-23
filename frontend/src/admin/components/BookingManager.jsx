import { useEffect, useState } from "react";
import api from "../../services/api";

export default function BookingManager() {
  const [bookings, setBookings] = useState([]);

  async function loadBookings() {
    try {
      const response = await api.get("/bookings/");
      setBookings(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function updateStatus(id, status) {
  try {
    await api.put(`/bookings/${id}/${status}`);

    loadBookings();
  } catch (error) {
    console.error(error);
  }
}

  return (
    <div className="bg-white rounded-xl shadow p-8 mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Customer Bookings
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-3 text-left">Customer</th>
            <th className="p-3 text-left">Package</th>
            <th className="p-3 text-left">Travel Date</th>
            <th className="p-3 text-left">Travelers</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-b">
              <td className="p-3">
                {booking.customer_name}
              </td>

              <td className="p-3">
                {booking.package_name}
              </td>

              <td className="p-3">
                {booking.travel_date}
              </td>

              <td className="p-3">
                {booking.travelers}
              </td>

              <td className="p-3">
  <select
    value={booking.status}
    onChange={(e) =>
      updateStatus(
        booking.id,
        e.target.value
      )
    }
    className="border rounded p-2"
  >
    <option>Pending</option>
    <option>Confirmed</option>
    <option>Cancelled</option>
  </select>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}