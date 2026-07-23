import { useEffect, useState } from "react";
import api from "../../services/api";

export default function MessageManager() {
  const [messages, setMessages] = useState([]);

  async function loadMessages() {
    try {
      const response = await api.get("/messages/");
      setMessages(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteMessage(id) {
    if (!window.confirm("Delete this message?")) return;

    try {
      await api.delete(`/messages/${id}`);
      loadMessages();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow p-8 mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Customer Messages
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-3">Name</th>
            <th className="p-3">Subject</th>
            <th className="p-3">Email</th>
            <th className="p-3">Status</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {messages.map((msg) => (
            <tr key={msg.id} className="border-b">
              <td className="p-3">{msg.name}</td>
              <td className="p-3">{msg.subject}</td>
              <td className="p-3">{msg.email}</td>
              <td className="p-3">{msg.status}</td>

              <td className="p-3">
                <button
                  onClick={() => deleteMessage(msg.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}