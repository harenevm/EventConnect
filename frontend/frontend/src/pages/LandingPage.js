import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen">

      <h1 className="text-5xl font-bold mb-6">EventConnect</h1>
      <p className="text-xl mb-8">Discover. Participate. Connect.</p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate("/student-auth")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg"
        >
          Student
        </button>

        <button
          onClick={() => navigate("/organizer-login")}
          className="px-6 py-3 bg-green-600 text-white rounded-lg"
        >
          Organizer
        </button>
      </div>

    </div>
  );
}
