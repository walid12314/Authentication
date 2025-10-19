import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky bg-gradient-to-br from-[#3f416a] to-[#1f2132] text-white top-0 left-0 w-full z-50 px-6 py-2 flex justify-between items-center">
      <img
        src={logo}
        alt="Logo"
        onClick={() => navigate("/")}
        className="lg:w-60 w-35 md:w-48 cursor-pointer"
      />

      <div className="hidden md:flex gap-8 text-white font-medium">
        <NavLink to="/" className={({ isActive }) => isActive ? "text-[#00CAFF] font-bold" : "hover:text-[#00CAFF]"}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "text-[#00CAFF] font-bold" : "hover:text-[#00CAFF]"}>About</NavLink>
        <NavLink to="/services" className={({ isActive }) => isActive ? "text-[#00CAFF] font-bold" : "hover:text-[#00CAFF]"}>Services</NavLink>
        <NavLink to="/products" className={({ isActive }) => isActive ? "text-[#00CAFF] font-bold" : "hover:text-[#00CAFF]"}>Products</NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? "text-[#00CAFF] font-bold" : "hover:text-[#00CAFF]"}>Contact</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
