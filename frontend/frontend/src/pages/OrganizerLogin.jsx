import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function OrganizerLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const loginOrganizer = async () => {
    const res = await axios.post("http://localhost:5000/organizer/login", form);
    if (res.data.success) navigate("/organizer-dashboard");
    else alert(res.data.message);
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h2 className="text-3xl font-bold mb-5">Organizer Login</h2>

      <div className="w-80 flex flex-col gap-3">
        <input name="email" onChange={changeHandler} placeholder="Email"
          className="border p-2 rounded" />

        <input name="password" type="password" onChange={changeHandler} placeholder="Password"
          className="border p-2 rounded" />

        <button
          onClick={loginOrganizer}
          className="bg-green-600 text-white py-2 rounded mt-2"
        >
          Login
        </button>
      </div>

    </div>
  );
}
