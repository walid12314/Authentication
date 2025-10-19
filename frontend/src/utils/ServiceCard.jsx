import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceCard = ({ title, description, icon, slug }) => {
  
  return (
    <Link
      to={`/services/${slug}`}
      className={`relative flex items-center h-[110px] bg-white shadow-md px-4 overflow-hidden transition-all duration-300 group hover:bg-[#002c8b]`}
    >
      <h3
        className={`flex items-center text-[#002c8b] font-semibold text-[18px] transition-all duration-300 group-hover:text-white`}
      >
        <img
          src={icon}
          alt={title}
          className="h-[47px] w-[47px] mr-3 -ml-12 transition-all duration-300 group-hover:ml-0"
        />
        {title}
        {description}
      </h3>

      <ArrowRight
        className={`absolute top-2 right-2 text-[#002c8b] transform -rotate-45 transition-all duration-300 group-hover:text-white group-hover:rotate-0`}
        size={32}
      />
    </Link>
  );
};

export default ServiceCard;
