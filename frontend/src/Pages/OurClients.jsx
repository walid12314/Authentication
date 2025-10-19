import React from 'react';
import { useState, useEffect } from 'react';
import api from "../utils/api.js";
import { toast } from 'react-toastify';

const OurClients = () => {
    const [textData, setTextData] = useState({
    title: "",
    description: "",
    buttonText: "",
    buttonLink: "",
  });
    const [logos, setLogos] = useState([]);
    
    useEffect(() => {
      (async () => {
        try {
          const [textRes, logoRes] = await Promise.all([
            api.get("/client-text"),
            api.get("/client-logo"),
          ]);
          if (textRes.data) setTextData(textRes.data);
          setLogos(logoRes.data || []);
        } catch {
          toast.error("Failed to load client data");
        }
      })();
    }, []);

  return (
    <div className="lg:py-20 px-2 py-10 lg:px-35" >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-12 lg:gap-8 items-center">
          {/* Left Section */}
          <div className="md:col-span-4">
            <div>
              <div className="relative">
              <span className='w-22 top-10 h-3 absolute bg-[#F15922] z-0'></span>
              <h2 className="text-[40px] relative font-bold text-[#002c8b] mb-4 z-10">
                {textData.title}
              </h2></div>
              <p className="text-lg text-justify text-[#6F6F6F] mb-6">
                {textData.description}
              </p>
              {textData.buttonText && (
                <a
                  href="#"
                  className="inline-block w-[170px] text-center py-2 px-4 border border-[#F15922] text-[#F15922] rounded-full transition-all hover:bg-[#F15922] hover:text-white"
                >
                  {textData.buttonText}
                </a>
              )}
            </div>
          </div>

          {/* Right Section (Logos Grid) */}
          <div className="md:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-3  border-[#D3D3D3]">
              {logos.map((logo, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-center h-20 lg:h-[180px] border-b lg:border-r border-[#D3D3D3] 
                    ${(index + 1) % 3 === 0 ? "border-r-0" : ""} 
                    ${index >= logos.length - 3 ? "lg:border-b-0" : ""}`}
                >
                  <img src={`http://localhost:5000${logo.logoUrl}`} className="w-33 lg:w-[180px]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 
export default OurClients
