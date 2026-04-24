"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductSlider() {
  const scrollRef = useRef();

  const products = [
    {
      name: "Xundd XDOT-065 Folding Fan",
      price: "৳ 2,150",
      img: "/fan/1.png",
    },
    {
      name: "Xiaomi Solove F5 4000mAh",
      price: "৳ 2,050",
      img: "/fan/2.png",
    },
    {
      name: "JISULIFE FA17 Outdoor Fan",
      price: "৳ 4,200",
      img: "/fan/3.png",
    },
    {
      name: "Xiaomi Aisolve F01",
      price: "৳ 980",
      img: "/fan/4.png",
    },
    {
      name: "JISULIFE FA13R",
      price: "৳ 3,900",
      img: "/fan/5.png",
    },
  ];

  const scroll = (direction) => {
    if (direction === "left") {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-12 px-4">

      {/* TITLE + ARROWS */}
      <div className="flex items-center justify-between mb-6">
        
        <h2 className="text-4xl font-bold">
          <span className="text-black">Rechargeable </span>
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Fan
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

      {/* SLIDER */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide"
      >
        {products.map((p, i) => (
          <div
            key={i}
            className="min-w-[260px] bg-white rounded-xl shadow-sm p-4"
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

            <p className="mt-2 font-semibold text-lg">
              {p.price}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}