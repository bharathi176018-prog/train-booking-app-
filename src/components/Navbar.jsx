import React from "react";
import { BrowserRouter,Routes,Route, Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Train Booking App</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/booking">Booking</Link>
      </div>
    </nav>
  );
}

export default Navbar;  