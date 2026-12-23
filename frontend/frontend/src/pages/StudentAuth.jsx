import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function StudentAuth() {
  const [mode, setMode] = useState("login"); 
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitLogin = async () => {
    const res = await axios.post("http://localhost:5000/student/login", form);
    if (res.data.success) navigate("/student-dashboard");
    else alert(res.data.message);
  };

  const submitSignup = async () => {
    const res = await axios.post("http://localhost:5000/student/signup", form);
    if (res.data.success) navigate("/student-dashboard");
    else alert(res.data.message);
  };

  return (
    <div className="flex flex-col items-center mt-20">

      <h2 className="text-3xl font-bold mb-5">
        {mode === "login" ? "Student Login" : "Student Signup"}
      </h2>

      {/* Switch buttons */}
      <div className="flex gap-4 mb-6">
        <button className="px-4 py-2 bg-gray-200" onClick={() => setMode("login")}>
          Login
        </button>
        <button className="px-4 py-2 bg-gray-200" onClick={() => setMode("signup")}>
          Signup
        </button>
      </div>

      <div className="w-80 flex flex-col gap-3">

        {mode === "signup" && (
          <input name="name" onChange={changeHandler} placeholder="Full Name"
            className="border p-2 rounded" />
        )}

        <input name="email" onChange={changeHandler} placeholder="Email"
          className="border p-2 rounded" />

        <input name="password" onChange={changeHandler} placeholder="Password" type="password"
          className="border p-2 rounded" />

        <button
          onClick={mode === "login" ? submitLogin : submitSignup}
          className="bg-blue-600 text-white py-2 rounded mt-2"
        >
          {mode === "login" ? "Login" : "Signup"}
        </button>

      </div>
    </div>
  );
}
