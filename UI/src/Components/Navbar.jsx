import React from 'react';
import { Link , useLocation} from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-purple-950/30">
      <div className="flex items-center gap-2 text-white font-semibold text-lg tracking-wide">
        <span className="text-purple-400 text-xl">📷</span>
        AI Image Generator
      </div> 
     <Link
  to="/history"
  className={`
    px-5 py-2 rounded-lg
    transition
    duration-300
    shadow-lg
    ${
      location.pathname === "/history"
      ? "bg-purple-700"
      : "bg-gradient-to-r from-blue-600 to-purple-600"
    }
  `}
>
  🕒 History
</Link>
    </nav>
  );
}

export default Navbar;