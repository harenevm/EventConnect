import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import StudentAuth from "./pages/StudentAuth"; 
import OrganizerLogin from "./pages/OrganizerLogin";
import StudentDashboard from "./pages/StudentDashboard";
import OrganizerDashboard from "./pages/OrganizerDashboard";

function App() {
  return (
    <Router>
      <Routes>

        {/* Landing */}
        <Route path="/" element={<LandingPage />} />

        {/* Student Login + Signup */}
        <Route path="/student-auth" element={<StudentAuth />} />

        {/* Organizer Login */}
        <Route path="/organizer-login" element={<OrganizerLogin />} />

        {/* Dashboards */}
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />

      </Routes>
    </Router>
  );
}

export default App;
