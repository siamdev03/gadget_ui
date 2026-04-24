"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function FeaturedProducts() {
  const scrollRef = useRef();
  const [active, setActive] = useState("deals");

  const products = [
    {
      name: "iPhone 16 Pro Max",
      price: "৳ 147,000",
      old: "৳165,000",
      off: "৳ 18,000 OFF",
      img: "/fp/1.png",
    },
    {
      name: "iPhone 17",
      price: "৳ 102,000",
      old: "৳120,000",
      off: "৳ 18,000 OFF",
      img: "/fp/2.png",
    },
    {
      name: "Galaxy Buds Core",
      price: "৳ 4,500",
      old: "৳4,800",
      off: "৳ 300 OFF",
      img: "/fp/3.png",
    },
    {
      name: "PHILIPS HD4929 Cooker",
      price: "৳ 7,200",
      old: "৳9,450",
      off: "৳ 2,250 OFF",
      img: "/fp/4.png",
    },
    {
      name: "Galaxy Tab A11",
      price: "৳ 17,000",
      old: "৳18,500",
      off: "৳ 1,500 OFF",
      img: "/fp/5.png",
    },
  ];

  const scroll = (dir) => {
    if (dir === "left") {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-4">

      {/* TITLE + ARROWS */}
      <div className="flex items-center justify-between mb-4">
        
        <h2 className="text-4xl font-bold">
          <span className="text-black">Featured </span>
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Products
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

      {/* FILTER BUTTONS */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActive("deals")}
          className={`px-5 py-2 rounded-full text-sm font-medium ${
            active === "deals"
              ? "bg-black text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          BEST DEALS
        </button>

        <button
          onClick={() => setActive("top")}
          className={`px-5 py-2 rounded-full text-sm font-medium ${
            active === "top"
              ? "bg-black text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          TOP SELLING
        </button>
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