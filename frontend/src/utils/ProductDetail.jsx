import { useParams, useNavigate } from "react-router-dom";
import Footer from "../Pages/Footer";
import Navbar from "./Navbar.jsx";
import api from "../utils/api";
import { useState,useEffect } from "react";
const ProductDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [ product , setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const fetchProduct = async () => {
        try {
          const res = await api.get(`/product/slug/${slug}`);
          setProduct(res.data);
          console.log(res.data);
        } catch (err) {
          console.error("Error fetching product:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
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
    <div className="min-h-screen bg-white text-white">
      <Navbar />
      <div className="flex flex-col items-center py-20 px-6" >
      <img src={`http://localhost:5000${product.image}`} alt={product.title} className="w-64 mb-8 shadow-lg rounded-2xl" />
      <h1 className="text-4xl font-bold text-[#00caff] mb-4">{product.title}</h1>
      <p className="max-w-2xl text-gray-500 text-center mb-6">{product.longDescription}</p>

      <div className="flex flex-row gap-2"><button
        onClick={() => navigate("/products")}
        className="mt-6 bg-[#00179a] text-white px-6 py-2 rounded-full hover:bg-[#009ecc] transition"
      >
        Back to Products
      </button>
      <button
        onClick={() => navigate("/home")}
        className="mt-6 bg-[#00179a] text-white px-6 py-2 rounded-full hover:bg-[#009ecc] transition"
      >
        Back to Home
      </button></div>
    </div></div>
    <Footer description="Lorem ipsum proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum aucto nisi elit consequat ipsum nec sagittis sem nibh id elit."
          services={[
            "Web hosting & domain",
            "Cyber Security",
            "Development (Software, Website & App)",
            "Creative (UI/UX & Graphic)",
            "Data Analytics",
            "IoT",
            "AI & ML",
          ]}
          quickLinks={["Home", "About Us", "Our Services", "Our Products", "Contact Us"]}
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

export default ProductDetail;
