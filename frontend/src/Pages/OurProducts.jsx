import React, { useState, useEffect } from "react";
import ProductCard from "../utils/ProductCard";
import api from "../utils/api.js"

const Products = () => {
  
   const [products, setProducts] = useState([]);

   useEffect(() => {
       const fetchProducts = async () => {
         try {
           const res = await api.get("/product");
           setProducts(res.data); 
         } catch (err) {
           console.error("Error fetching product:", err);
         } 
       };
       fetchProducts();
     }, []);
   
  return (
    <div className="lg:px-35 px-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
        <div className="">
         <div className="relative mt-15 mb-5">
          <span className="absolute top-11 w-20 h-3 bg-[#F15922] z-0"></span>
         <h2 className='relative text-[45px] font-black text-[#002c8b] z-10'>Our Products</h2>
         
         </div>
         <p className='text-justify font-medium text-[#6F6F6F] text-lg mr-5'>Lorem ipsum proin gravida nibh vel velit auctor aliquet.Aenean
          sollicitudin, lorem quis bibendum aucto nisi elit consequat ipsum
          nec sagittis sem nibh id elit.</p>
        </div>

        {/* Product Cards */}
        {products.map((product, idx) => (
          <ProductCard
            key={idx}
            title={product.title}
            description={product.longDescription}
            image={product.image}
            slug={product.slug}
          />
        ))}
      </div>
    </div>
  );
};


export default Products;
