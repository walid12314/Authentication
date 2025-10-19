import { useState } from "react";
import search from "../assets/search.svg"
export default function SearchBar({ open, setOpen }) {
  //const [open, setOpen] = useState(false);

  return (
    <>
      {/* 🔍 Search Button (with image) */}
      <button
        onClick={() => {setOpen(true);
        document.body.style.overflow= "hidden";
        }}
      >
      <img src={search} className="w-5 lg:w-9"/>
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => {setOpen(false);
          document.body.style.overflow= "auto";
          }}>

          </div>
      )}

      {/* Offcanvas */}
      <div
        className={`fixed top-0 right-0 h-full lg:w-100 bg-[#171a88]
             text-white z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex flex-col mt-5 mr-5 mb-10 ">
        <h6 className="text-white text-xl cursor-pointer justify-center text-end ">Close</h6>
        <button className="text-white font-bold cursor-pointer text-end mr-4" 
        onClick={() => {setOpen(false);
        document.body.style.overflow= "auto";
        }}>
              ✕
        </button>
        </div>

        {/* Body */}
        <div className="px-6">
          {/* Search Input */}
          <div className="flex relative flex-row items-center gap-2 border-b border-gray-300 pb-2">
            <input
              type="text"
              placeholder="Search here..."
              autoFocus
              className="flex bg-transparent outline-none text-white placeholder-white text-lg"
            />
            <button className="text-white absolute left-80 hover:opacity-80">
              <img src={search} className="w-6" />
            </button>
          </div>

          {/* Tags */}
          <div className="mt-10">
            <h3 className="text-lg font-semibold mb-4">Popular Searches</h3>
            <ul className="flex flex-wrap gap-4 ">
              {[
                "Web Hosting",
                "Graphic Designing",
                "Web Designing",
                "Web Development",
                "Data Analytics",
              ].map((tag) => (
                <li key={tag}>
                  <span
                    href="#"
                    className="bg-white text-gray-800 text-sm px-2 py-1.5 rounded hover:bg-blue-400 hover:text-white transition"
                  >
                    {tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
