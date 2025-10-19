import React, { useState } from "react";
import logo from '../assets/logo.svg';
import { Link } from "react-scroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faLinkedin, faTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";

const MenuToggler = ({ menuOpen, setMenuOpen }) => {
  //const [] = useState(false);

  return (
    <>
       {!menuOpen && (
      <div className="w-5 lg:w-9 flex flex-col" 
      onClick={() =>{ setMenuOpen(true);  document.body.style.overflow = "hidden";}}>
        <span className="bg-white h-1 mb-2 w-5 ml-3 lg:ml-auto transition-all duration-300 group-hover:w-[18px] group-hover:ml-0 group-hover:mr-auto"></span>
        <span className="bg-white h-1 mb-2 w-8 lg:w-full"></span>
        <span className="bg-white h-1 w-4 mr-auto transition-all duration-300 group-hover:w-5 group-hover:ml-auto group-hover:mr-0"></span>
      </div>
       )}
      {menuOpen && (
        <div className="fixed inset-0 bg-gradient-to-br from-[#171a88] to-[#0f1018] z-40 animate-fadeIn">
        <div className="flex flex-col lg:mr-15 lg:mt-5">
        <h6 className="text-white text-xl cursor-pointer justify-center text-end ">Close</h6>
        <button className="text-white font-bold cursor-pointer text-end mr-4" 
        onClick={() =>{ setMenuOpen(false);document.body.style.overflow = "auto";}}>
              ✕
        </button>
        </div>
          <div className="flex flex-col gap-5 lg:gap-0 p-5">
          <div className="flex justify-center lg:mb-40">
          <img className='w-40 lg:w-100' src={logo} alt="" /></div>
          <div className="flex flex-col gap-2 md:flex-row justify-center lg:mb-45 items-center text-white text-xl">
          <Link to="home" smooth={true} duration={500} onClick={() => {setMenuOpen(false);document.body.style.overflow = "auto";}} className="lg:text-[26px]  hover:text-[#00CAFF] transition-colors">
              Home
          </Link>
          <Link to="about" smooth={true} duration={500} onClick={() => {setMenuOpen(false);document.body.style.overflow = "auto";}} className="md:pl-20 lg:text-[26px]  hover:text-[#00CAFF] transition-colors">
              About
          </Link>
          <Link to="services" smooth={true} duration={500} onClick={() => {setMenuOpen(false);document.body.style.overflow = "auto";}} className="md:pl-20 lg:text-[26px]  hover:text-[#00CAFF] transition-colors">
              Services
          </Link>
          <Link to="products" smooth={true} duration={500} onClick={() => {setMenuOpen(false);document.body.style.overflow = "auto";}} className="md:pl-20 lg:text-[26px]  hover:text-[#00CAFF] transition-colors">
              Products
          </Link>
          <Link to="contact" smooth={true} duration={500} onClick={() => {setMenuOpen(false);document.body.style.overflow = "auto";}} className="md:pl-20 lg:text-[26px]  hover:text-[#00CAFF] transition-colors">
              Contact Us
          </Link>
          </div>
          <div className="flex flex-row justify-center space-x-1 lg:space-x-6 pb-8">
          <div href="#" src="null" className="text-white text-3xl hover:text-orange-500">
          <FontAwesomeIcon icon={faFacebookF} />  
          </div>
          <div href="#" src="null" className="text-white text-3xl hover:text-orange-500">
          <FontAwesomeIcon icon={faTwitter} />  
          </div>
          <div href="#" src="null" className="text-white text-3xl hover:text-orange-500">
          <FontAwesomeIcon icon={faInstagram} /> </div>
          <div href="#" src="null" className="text-white text-3xl hover:text-orange-500">
          <FontAwesomeIcon icon={faLinkedin} /> </div>
          <div href="#" src="null" className="text-white text-3xl hover:text-orange-500">
          <FontAwesomeIcon icon={faYoutube} />  </div>  
          </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MenuToggler;
