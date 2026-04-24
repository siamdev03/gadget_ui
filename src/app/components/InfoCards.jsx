"use client";

import { useState } from "react";
import Image from "next/image";

export default function InfoCards() {
  const images = [
    "/info/1.jpg",
    "/info/2.jpg",
    "/info/3.jpg",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = (i) => {
    setCurrent(i);
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-4">

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* LEFT TEXT */}
        <div className="bg-[#f3e6d8] p-6 rounded-xl shadow-sm">
          <h3 className="font-bold text-lg mb-3">
            Bangladesh's Trusted Tech E-Commerce Store
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            In Bangladesh, Apple Gadgets has emerged as the premier source...
          </p>
        </div>

        {/* CENTER IMAGE SLIDER */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          
          <Image
            src={images[current]}
            alt="slider"
            width={400}
            height={300}
            className="w-full h-[250px] object-contain bg-white transition duration-500"
          />

          {/* DOTS */}
          <div className="flex justify-center gap-2 py-3">
            {images.map((_, i) => (
              <div
                key={i}
                onClick={() => nextSlide(i)}
                className={`h-2 w-2 rounded-full cursor-pointer transition ${
                  current === i ? "bg-orange-500 w-4" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT TEXT */}
        <div className="bg-[#e6eef5] p-6 rounded-xl shadow-sm">
          <h3 className="font-bold text-lg mb-3">
            Smartphones & Tablets
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            Looking for a reliable smartphone or tablet...
          </p>
        </div>

        {/* BOTTOM LEFT */}
        <div className="bg-[#f3e6d8] p-6 rounded-xl shadow-sm">
          <h3 className="font-bold text-lg mb-3">
            Mobile Accessories You Can Rely On
          </h3>
          <p className="text-sm text-gray-700">
            The right accessories make your tech life easier...
          </p>
        </div>

        {/* BOTTOM CENTER */}
        <div className="bg-[#f5dede] p-6 rounded-xl shadow-sm">
          <h3 className="font-bold text-lg mb-3">
            Smartwatches & Fitness Bands
          </h3>
          <p className="text-sm text-gray-700">
            Smartwatches are more than just timekeepers...
          </p>
        </div>

        {/* BOTTOM RIGHT */}
        <div className="bg-[#e4f0dd] p-6 rounded-xl shadow-sm">
          <h3 className="font-bold text-lg mb-3">
            AirPods & Audio Devices
          </h3>
          <p className="text-sm text-gray-700">
            Music should sound rich, clear, and uninterrupted...
          </p>
        </div>

      </div>
    </div>
  );
}