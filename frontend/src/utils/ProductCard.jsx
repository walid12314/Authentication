import { Link } from "react-router-dom";

const ProductCard = ({ title, description, image, slug }) => (
  <div className="relative mb-6 group overflow-hidden cursor-pointer">
    <img src= {`http://localhost:5000${image}`} 
              alt={title} 
              className="w-full h-auto" />

    <div className="absolute left-0 right-0 bottom-0 w-[90%] mx-auto bg-[#002c8bcc] p-6 h-[20%] flex justify-center items-start text-center transition-all duration-300 group-hover:h-full group-hover:w-full group-hover:items-center">
      <div className="transition-all duration-300">
        <h2 className="text-white text-2xl mb-24 group-hover:mb-4 group-hover:text-3xl transition-all">
          {title}
        </h2>
        <p className="text-white truncate-4 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {description}
        </p>
        <Link
          to={`/products/${slug}`}
          className="inline-block bg-white text-orange-500 border border-orange-500 rounded-full px-6 py-2 hover:bg-orange-500 hover:text-white transition-all"
        >
          Read More
        </Link>
      </div>
    </div>
  </div>
);
export default ProductCard