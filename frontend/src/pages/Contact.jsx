import { useState } from "react";
import api from "../services/api";
export default function Contact() {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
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
    await api.post("/messages/", formData);

    alert("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

  } catch (error) {
    console.error(error);
    alert("Failed to send message.");
  }
}
  return (
  <div className="min-h-screen bg-gray-100 py-20">
    <div className="max-w-3xl mx-auto bg-white p-10 rounded-xl shadow">

      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        Contact Us
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full border rounded-lg p-3"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border rounded-lg p-3"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="w-full border rounded-lg p-3"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          className="w-full border rounded-lg p-3"
          value={formData.subject}
          onChange={handleChange}
        />

        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          className="w-full border rounded-lg p-3"
          value={formData.message}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg"
        >
          Send Message
        </button>

      </form>

    </div>
  </div>
);
}