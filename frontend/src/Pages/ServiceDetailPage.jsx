import { useParams, useNavigate } from "react-router-dom";
import Footer from "./Footer.jsx";
import Navbar from "../utils/Navbar.jsx";
import { useState, useEffect } from "react";
import api from "../utils/api.js";

const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get(`/services/slug/${slug}`);
        setService(res.data);
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching service:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [slug]);

  if (loading) {
    return (
     <div className="flex items-center justify-center bg-gradient-to-br from-[#171a88] to-[#0f1018] h-screen ">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#00caff]"></div>
      </div>
    );
  }

  return (
    <>
<Navbar />
<div className="relative w-full h-[400px] lg:h-[500px]">
  <img
    src={`http://localhost:5000${service.bannerImage}`}
    alt={service.title}
    className="w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-center text-white">
    <h1 className="text-3xl lg:text-5xl font-bold">{service.title}</h1>
  </div>
</div>

{/* Service Content */}
<section className="max-w-4xl mx-auto px-6 py-16">
  <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
    {service.longDescription }
  </p>

  <div className="flex flex-wrap gap-4 mt-10 justify-center">
    <button
      onClick={() => navigate("/services")}
      className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
    >
      Back to Services
    </button>
    <button
      onClick={() => navigate("/home")}
      className="bg-gray-100 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-200 transition"
    >
      Back to Home
    </button>
  </div>
</section>

      {/* Footer */}
      <Footer
        description="Lorem ipsum proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum aucto nisi elit consequat ipsum nec sagittis sem nibh id elit."
        services={[
          "Web hosting & domain",
          "Cyber Security",
          "Development (Software, Website & App)",
          "Creative (UI/UX & Graphic)",
          "Data Analytics",
          "IoT",
          "AI & ML",
        ]}
        quickLinks={[
          "Home",
          "About Us",
          "Our Services",
          "Our Products",
          "Contact Us",
        ]}
        office={{
          address: "Office TF 24 Deans trade center, Peshawar Pakistan",
          phone: "+92 91 123 45678",
          email: "info@email.com",
        }}
        socials={["facebook", "twitter", "instagram", "linkedin", "youtube"]}
        copyright="© 2025 AI Digital Systems, All Rights Reserved"
      />
    </>
  );
};

export default ServiceDetail;
