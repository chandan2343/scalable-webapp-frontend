import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-blue-600 p-4 text-white flex justify-center space-x-6">
        <Link className="hover:underline" to="/">Home</Link>
        <Link className="hover:underline" to="/login">Login</Link>
        <Link className="hover:underline" to="/register">Register</Link>
        <Link className="hover:underline" to="/dashboard">Dashboard</Link>
      </nav>

      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
