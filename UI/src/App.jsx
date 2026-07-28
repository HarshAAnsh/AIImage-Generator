import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import History from "./Pages/History";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0b0813] text-white relative overflow-x-hidden antialiased">

        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none opacity-20 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-purple-600 via-indigo-900/20 to-transparent blur-3xl"></div>
        </div>

        {/* Secondary Background Glow */}
        <div className="absolute bottom-0 left-0 w-full h-[400px] pointer-events-none opacity-10 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600 via-purple-900/20 to-transparent blur-3xl"></div>
        </div>

        <div className="relative z-10">

          <Navbar />

          <main className="pb-16">

            <Routes>
              <Route
                path="/"
                element={<Home />}
              />

              <Route
                path="/history"
                element={<History />}
              />

            </Routes>

          </main>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;