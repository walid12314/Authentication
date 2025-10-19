import React, { useState, useEffect } from "react";
import api from "../utils/api.js";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  // Provide a default empty structure so the UI can render immediately
  const [footer, setFooter] = useState({
    description: "",
    services: [],
    quickLinks: [],
    office: { address: "", phone: "", email: "" },
    socials: [],
    copyright: "",
    logo: "",
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/footer");
        setFooter(res.data);           // res.data is already the object
      } catch (err) {
        console.error("Failed to load footer", err);
        // Keep default state if request fails
      }
    })();
  }, []);

  // Destructure for cleaner JSX
  const {
    description,
    services,
    quickLinks,
    office,
    socials,
    copyright,
    logo,
  } = footer;

  return (
    <footer className="bg-[#04102B]">
      <div className="container px-2 mx-auto pt-16 pb-20 lg:px-20">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div>
            {logo && (
              <img
                src={`http://localhost:5000${logo}`}
                alt="Logo"
                className="w-[240px] mb-5"
              />
            )}
            <p className="text-white text-[16px] mb-6">{description}</p>
            <a
              href="#"
              className="inline-block w-[170px] text-center py-2 px-4 border border-[#F15922] text-[#F15922] rounded-full transition-all hover:bg-[#F15922] hover:text-white"
            >
              Read More
            </a>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-[#00AEEF] text-3xl mb-6">Our Services</h2>
            <ul>
              {services.map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="block text-white py-2 hover:text-[#00AEEF]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#00AEEF] mb-6 text-3xl">Quick Links</h3>
            <ul>
              {quickLinks.map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="block text-white py-2 hover:text-[#00AEEF]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Info */}
          <div>
            <h3 className="text-[#00AEEF] mb-6 text-3xl">Our Office</h3>
            <ul className="mb-4">
              <li className="flex items-start mb-2 text-white">
                <FaMapMarkerAlt className="text-[#00AEEF] mr-3 w-6 mt-1" />
                <span>{office.address}</span>
              </li>
              <li className="flex items-start mb-2 text-white font-light">
                <FaPhone className="text-[#00AEEF] mr-2 w-6 mt-1" />
                <span>{office.phone}</span>
              </li>
              <li className="flex items-start mb-2 text-white font-light">
                <FaEnvelope className="text-[#00AEEF] mr-2 w-6 mt-1" />
                <a href={`mailto:${office.email}`} className="hover:text-[#00AEEF]">
                  {office.email}
                </a>
              </li>
            </ul>
            <ul className="flex space-x-2">
              {socials.includes("facebook") && (
                <li>
                  <a href="#" className="text-white text-lg hover:text-[#00AEEF]">
                    <FaFacebookF />
                  </a>
                </li>
              )}
              {socials.includes("twitter") && (
                <li>
                  <a href="#" className="text-white text-lg hover:text-[#00AEEF]">
                    <FaTwitter />
                  </a>
                </li>
              )}
              {socials.includes("instagram") && (
                <li>
                  <a href="#" className="text-white text-lg hover:text-[#00AEEF]">
                    <FaInstagram />
                  </a>
                </li>
              )}
              {socials.includes("linkedin") && (
                <li>
                  <a href="#" className="text-white text-lg hover:text-[#00AEEF]">
                    <FaLinkedinIn />
                  </a>
                </li>
              )}
              {socials.includes("youtube") && (
                <li>
                  <a href="#" className="text-white text-lg hover:text-[#00AEEF]">
                    <FaYoutube />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#002c8b] py-3">
        <div className="container mx-auto text-center">
          <p className="text-white text-[15px] m-0">{copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
