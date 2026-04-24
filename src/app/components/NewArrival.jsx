"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function NewArrival() {
  const scrollRef = useRef();
  const [active, setActive] = useState("gadgets");

  const products = [
    {
      name: "Portable Handheld Foldable Mini Turbo Fan",
      price: "৳ 890",
      img: "/na/1.png",
    },
    {
      name: "XUNDD XDOT-077 Metal Cooling Fan",
      price: "৳ 2,600",
      img: "/na/2.png",
    },
    {
      name: "Xundd XDOT-065 Folding Fan",
      price: "৳ 2,150",
      img: "/na/3.png",
    },
    {
      name: "JYSUPER JY-2320 Mini Fan",
      price: "৳ 600",
      img: "/na/4.png",
    },
    {
      name: "Anker A1638 Power Bank",
      price: "৳ 5,000",
      old: "৳5,500",
      off: "৳ 500 OFF",
      img: "/na/5.png",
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
          <span className="text-black">New </span>
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Arrival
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

      {/* TABS */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActive("gadgets")}
          className={`px-5 py-2 rounded-full text-sm font-medium ${
            active === "gadgets"
              ? "bg-black text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Gadgets
        </button>

        <button
          onClick={() => setActive("device")}
          className={`px-5 py-2 rounded-full text-sm font-medium ${
            active === "device"
              ? "bg-black text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Device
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