import React, { useEffect, useState } from "react";
import ServiceCard from "../utils/ServiceCard";
import api from "../utils/api";

const ServicesSection = () => {
  const [services, setServices] = useState([]);
  
  const data = {
    title: "Our Services",
    description:
      "We fuel the growth of purpose driven brands through strategy activation, design empowerment, and market adoption.",
  };

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get("/services");
        setServices(res.data); // backend should return array of services
      } catch (err) {
        console.error("Error fetching services:", err);
      } 
    };
    fetchServices();
  }, []);

  return (
    <section className="bg-[#F5F4F2] lg:h-screen" >
      <div className="container mx-auto px-4 py-10 lg:py-0" >
        <div className="flex flex-col lg:flex-row lg:justify-between lg:pt-25">
          <div className="text-3xl lg:text-[45px] lg:ml-25 font-black text-[#002c8b]">
            <h1>{data.title}</h1>
          </div>
          <span className="relative -top-1.5 lg:right-97 lg:top-11.5 w-24 h-3 bg-[#F15922]"></span>
          <div className="lg:w-105 lg:mr-30 mt-5 leading-5 lg:text-[16px]">
            <p>{data.description}</p>
          </div>
        </div>
        <div className="border-b-[0.3px] text-[#707070] mx-5 my-7 lg:my-15 lg:mx-25"></div>
   
   
   <div className="lg:mx-20 space-y-5">
 
  <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    {services.slice(0, Math.floor(services.length / 4) * 4).map((service) => (
      <ServiceCard
        key={service._id}
        title={service.title}
        icon={`http://localhost:5000${service.icon}`}
        slug={service.slug}
      />
    ))}
  </div>

  {services.length % 4 !== 0 && (
    <div className="flex flex-col lg:flex-row justify-center pr-5 gap-5">
      {services.slice(Math.floor(services.length / 4) * 4).map((service) => (
        <div key={service._id} className=" lg:w-1/4">
        <ServiceCard
          title={service.title}
          icon={`http://localhost:5000${service.icon}`}
          slug={service.slug}
        /></div>
      ))}
    </div>
  )}
  </div>
</div>
</section>
  
)}

export default ServicesSection;
