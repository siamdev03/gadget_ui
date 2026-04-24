"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function NewTrends() {
  const scrollRef = useRef();

  const products = [
    {
      name: "Galaxy S26 Ultra 5G",
      price: "৳ 133,000",
      old: "৳ 137,000",
      off: "৳ 4,000 OFF",
      img: "/trend/1.png",
    },
    {
      name: "Nothing Phone (4a) Pro",
      price: "৳ 55,500",
      img: "/trend/2.png",
    },
    {
      name: "Galaxy A57 5G",
      price: "৳ 53,000",
      img: "/trend/3.png",
    },
    {
      name: "Xiaomi Pad 7",
      price: "৳ 38,500",
      old: "৳ 42,000",
      off: "৳ 3,500 OFF",
      img: "/trend/4.png",
    },
    {
      name: "iPhone 17",
      price: "৳ 102,000",
      old: "৳ 120,000",
      off: "৳ 18,000 OFF",
      img: "/trend/5.png",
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
    <div className="max-w-7xl mx-auto mt-14 px-4">

      {/* TITLE + ARROWS */}
      <div className="flex items-center justify-between mb-6">
        
        <h2 className="text-4xl font-bold">
          <span className="text-black">New </span>
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Trends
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
        className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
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

            <div className="mt-2">
              <p className="font-semibold text-lg">{p.price}</p>

              {p.old && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="line-through">{p.old}</span>
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                    {p.off}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}