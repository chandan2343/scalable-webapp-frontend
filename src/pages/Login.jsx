import { useForm } from "react-hook-form";
import { useState } from "react";
import api from "../api"; // ✅ use the shared API helper
import { useNavigate } from "react-router-dom";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await api.post("/login", data); // ✅ Send login request
      const token = res.data.token;

      // ✅ Save JWT token to localStorage
      localStorage.setItem("token", token);

      setMessage("Login successful! Redirecting...");
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
          Login
        </h2>

        {/* Email */}
        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          className="w-full border p-2 mb-2 rounded"
        />
        {errors.email && (
          <p className="text-red-600 text-sm mb-2">{errors.email.message}</p>
        )}

        {/* Password */}
        <label className="block mb-2 font-semibold">Password</label>
        <input
          type="password"
          {...register("password", { required: "Password is required" })}
          className="w-full border p-2 mb-2 rounded"
        />
        {errors.password && (
          <p className="text-red-600 text-sm mb-2">
            {errors.password.message}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        {message && (
          <p className="text-center mt-3 text-sm text-blue-700">{message}</p>
        )}

        <p className="text-center mt-3 text-sm">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}

export default Login;
