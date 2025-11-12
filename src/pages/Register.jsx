import { useForm } from "react-hook-form";
import axios from "axios";
import { useState } from "react";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [message, setMessage] = useState("");

  // ✅ Backend API base URL
  const API_URL = "http://localhost:5000/api/register"; // change this to your Render URL later

  // ✅ When form is submitted
  const onSubmit = async (data) => {
    try {
      const res = await axios.post(API_URL, data);
      setMessage(res.data.message || "User registered successfully!");
    } catch (err) {
      console.error("Error:", err);
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
          Register
        </h2>

        {/* Name Field */}
        <label className="block mb-2 font-semibold">Name</label>
        <input
          type="text"
          {...register("name", { required: "Name is required" })}
          className="w-full border p-2 mb-2 rounded"
        />
        {errors.name && (
          <p className="text-red-600 text-sm mb-2">{errors.name.message}</p>
        )}

        {/* Email Field */}
        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          className="w-full border p-2 mb-2 rounded"
        />
        {errors.email && (
          <p className="text-red-600 text-sm mb-2">{errors.email.message}</p>
        )}

        {/* Password Field */}
        <label className="block mb-2 font-semibold">Password</label>
        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Min length is 6 characters" },
          })}
          className="w-full border p-2 mb-2 rounded"
        />
        {errors.password && (
          <p className="text-red-600 text-sm mb-2">
            {errors.password.message}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Register
        </button>

        {/* Response Message */}
        {message && (
          <p className="text-center mt-3 text-sm text-blue-700">{message}</p>
        )}

        <p className="text-center mt-3 text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}

export default Register;
