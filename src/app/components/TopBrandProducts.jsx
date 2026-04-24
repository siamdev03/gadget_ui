"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TopBrandProducts() {
  const scrollRef = useRef();
  const [active, setActive] = useState("All");

  const brands = [
    "All","Apple","Samsung","Xiaomi","JBL","Anker","Nothing",
    "Sony","Motorola","OnePlus","Panasonic","Philips","ESR","Benks"
  ];

  const products = [
    {
      name: "QCY HT08 MeloBuds Pro",
      price: "৳ 3,200",
      old: "৳3,500",
      off: "৳ 300 OFF",
      img: "/tb/1.png",
    },
    {
      name: "QCY HT15 Buds ANC",
      price: "৳ 1,850",
      old: "৳2,300",
      off: "৳ 450 OFF",
      img: "/tb/2.png",
    },
    {
      name: "Anker R50i NC Earbuds",
      price: "৳ 2,550",
      old: "৳3,200",
      off: "৳ 650 OFF",
      img: "/tb/3.png",
    },
    {
      name: "OnePlus Nord Buds 3 Pro",
      price: "৳ 3,800",
      old: "৳4,800",
      off: "৳ 1,000 OFF",
      img: "/tb/4.png",
    },
    {
      name: "Apple Watch Series",
      price: "৳ 45,500",
      old: "৳53,500",
      off: "৳ 8,000 OFF",
      img: "/tb/5.png",
    },
  ];

  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-4">

      {/* TITLE + ARROWS */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-4xl font-bold">
          <span className="text-black">Top Brand </span>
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

      {/* BRAND FILTER */}
      <div className="flex gap-3 overflow-x-auto mb-6 scrollbar-hide">
        {brands.map((b, i) => (
          <button
            key={i}
            onClick={() => setActive(b)}
            className={`px-5 py-2 rounded-full text-sm whitespace-nowrap ${
              active === b
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {b}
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