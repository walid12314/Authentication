import React from "react";
import { Link } from "react-router-dom";
import imageOne from "../assets/welcome_img1.jpg";
import imageTwo from "../assets/welcome_img2.jpg";
import client from "../assets/client.svg";
import quality from "../assets/quality.svg";
import circle from "../assets/about_circle.svg";
import { useState, useEffect } from "react";
import api from "../utils/api";

const About = () => {
  const data = {
    title: "About Us",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also.",
    buttonText: "Read More",
    imageOne: imageOne,
    imageTwo: imageTwo,
    circleImage: circle,
    features: [
      { icon: client, text: "Client satisfaction is our reward" },
      { icon: quality, text: "We always complete tasks on time" },
    ],
  };

  const [content, setContent] = useState(data);
  const [imgone , setImgOne] = useState();
  const [imgtwo , setImgTwo] = useState();
  
  useEffect(() => {
      const fetchContent = async () => {
        try {
          const res = await api.get("/about");
          setContent(res.data);
          
          res.data.imageOne
          const imgone = new Image();
          imgone.src = `http://localhost:5000${res.data.imageOne}`;
          imgone.onload = () => setImgOne(imgone.src); // ✅ only swap when ready
          
          res.data.imageTwo
          const img = new Image();
          img.src = `http://localhost:5000${res.data.imageTwo}`;
          img.onload = () => setImgTwo(img.src); // ✅ only swap when ready
          

          
        } catch (err) {
          console.error("API failed, using default content:", err);
          setContent(data); // fallback if API fails
          
        }
      };
  
      fetchContent();
    }, []);

  const { title, description, buttonText, imageOne: img1, 
    imageTwo: img2, features } = content;

  return (
    <section className="lg:py-20 lg:m-20 px-2 py-7 flex lg:flex-row flex-col bg-white">
      <div className="flex lg:flex-row flex-col">
        {/* Left Images */}
        <div className="flex lg:relative md:w-1/2 lg:px-15 lg:justify-center">
          <div className="mr-6">
            <img src={imgone} alt="Image One" className="shadow-lg lg:w-64" />
          </div>

          <div className="relative mt-20">
            <img src={imgtwo} alt="Image Two" className="shadow-lg lg:w-64" />

            {/* Circular rotating text */}
            <div
              className="absolute right-1 -top-20 lg:-right-15 lg:-top-20 animate-spin"
              style={{ animationDuration: "20s" }}
            >
              <img src={data.circleImage} alt="circle text" className="w-25 lg:w-50" />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 lg:px-15">
          {/* Title */}
          <div className="relative flex flex-wrap mb-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 relative z-10">
              {title}
            </h2>
            <span className="absolute left-0 bottom-1 w-24 h-3 bg-orange-500"></span>
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-8 lg:mb-20 lg:text-lg">{description}</p>

          {/* Features */}
          <div className="flex flex-col gap-5 py-5 lg:flex-row lg:gap-10 lg:mb-15">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 lg:w-1/2">
                <img src={feature.icon} alt="feature" className="w-11 lg:w-20 object-contain text-blue-800" />
                <p className="text-gray-700">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* Button */}
          {buttonText && (
            <Link
              to="/about"
              className="inline-block border-2 border-orange-500 text-orange-500 px-7 lg:px-15 py-2 rounded-full font-medium hover:bg-orange-500 hover:text-white transition"
            >
              {buttonText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
