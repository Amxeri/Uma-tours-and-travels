import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
export default function Login() {
  const navigate = useNavigate();

const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

async function handleLogin() {
  try {
    const response = await api.post("/auth/login", {
      username,
      password,
    });

    localStorage.setItem(
      "token",
      response.data.access_token
    );

    alert("Login successful!");

    navigate("/dashboard");
  } catch (error) {
    console.error(error);
    alert("Invalid username or password");
  }
}
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Admin Login
        </h1>

       <input
  type="text"
  placeholder="Username"
  className="w-full border rounded-lg p-3 mb-5"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg p-3 mb-8"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
  onClick={handleLogin}
  className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
>
  Login
</button>

      </div>

    </div>
  );
}