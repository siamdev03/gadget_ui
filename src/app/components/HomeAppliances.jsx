"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HomeAppliances() {
  const scrollRef = useRef();
  const [active, setActive] = useState("mixer");

  const categories = [
    "Mixer Grinder & Blender",
    "Microwave Oven",
    "Air Fryer",
    "Induction Cooker",
    "Gas Stove",
    "Kitchen Hood",
    "Air Conditioner",
    "Power Station",
    "Rice Cooker",
  ];

  const products = [
    {
      name: "Philips HL7757 Mixer Grinder",
      price: "৳ 6,100",
      old: "৳10,450",
      off: "৳ 4,350 OFF",
      img: "/ha/1.png",
    },
    {
      name: "Panasonic MX-AV425",
      price: "৳ 12,200",
      old: "৳17,000",
      off: "৳ 4,800 OFF",
      img: "/ha/2.png",
    },
    {
      name: "Jaipan Fruttica Mixer",
      price: "৳ 5,200",
      old: "৳6,900",
      off: "৳ 1,700 OFF",
      img: "/ha/3.png",
    },
    {
      name: "Miyako Juicer",
      price: "৳ 3,100",
      old: "৳4,000",
      off: "৳ 900 OFF",
      img: "/ha/4.png",
    },
    {
      name: "Philips HL1606",
      price: "৳ 6,000",
      old: "৳7,560",
      off: "৳ 1,560 OFF",
      img: "/ha/5.png",
    },
  ];

  const scroll = (dir) => {
    if (dir === "left") {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-4">

      {/* TITLE + ARROWS */}
      <div className="flex items-center justify-between mb-4">
        
        <h2 className="text-4xl font-bold">
          <span className="text-black">Home </span>
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Appliances
          </span>
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border flex items-center justify-center"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center"
          >
            <ChevronRight />
          </button>
        </div>

      </div>

      {/* CATEGORY TABS */}
      <div className="flex gap-3 overflow-x-auto mb-6 scrollbar-hide">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-sm whitespace-nowrap ${
              active === cat
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* SLIDER */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {products.map((p, i) => (
          <div
            key={i}
            className="min-w-[260px] bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition"
          >
            <div className="flex justify-center">
              <Image
                src={p.img}
                alt={p.name}
                width={180}
                height={180}
                className="object-contain h-[180px]"
              />
            </div>

            <h3 className="mt-4 text-sm font-medium text-gray-800">
              {p.name}
            </h3>

            <div className="mt-2">
              <p className="font-semibold text-lg">{p.price}</p>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="line-through">{p.old}</span>
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                  {p.off}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}