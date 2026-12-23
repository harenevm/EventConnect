import React from "react";
import { Link } from "react-router-dom";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* NAVBAR */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link className="flex items-center gap-2" to="/">
            <div className="w-9 h-9 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">
              EC
            </div>
            <span className="font-bold text-lg">EventConnect</span>
          </Link>

          {/* SIMPLE NAVIGATION */}
          <nav className="flex gap-4 text-sm">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/events" className="hover:text-blue-600">Events</Link>
            <Link to="/" className="hover:text-blue-600">Logout</Link>
          </nav>

        </div>
      </header>

      {/* PAGE CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="py-4 text-center text-gray-500 border-t text-sm">
        © {new Date().getFullYear()} EventConnect — All rights reserved.
      </footer>

    </div>
  );
}
