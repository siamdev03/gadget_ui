"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ACDeals() {
  const scrollRef = useRef();

  const products = [
    {
      name: "Haier HSU-12TurboAqua",
      price: "৳ 42,900",
      old: "৳50,990",
      off: "৳ 8,090 OFF",
      img: "/ac/1.png",
    },
    {
      name: "Haier HSU-12 Clean Cool",
      price: "৳ 42,900",
      old: "৳57,990",
      off: "৳ 15,090 OFF",
      img: "/ac/2.png",
    },
    {
      name: "Midea MSI-12CRN",
      price: "৳ 42,900",
      old: "৳55,190",
      off: "৳ 12,290 OFF",
      img: "/ac/3.png",
    },
    {
      name: "Midea MSA-18CRN",
      price: "৳ 47,500",
      old: "৳61,990",
      off: "৳ 14,490 OFF",
      img: "/ac/4.png",
    },
    {
      name: "Midea MSI-18CR",
      price: "৳ 53,000",
      old: "৳73,900",
      off: "৳ 20,900 OFF",
      img: "/ac/5.png",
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

      {/* TOP BANNER */}
      <div className="mb-8">
        <Image
          src="/ac/banner.jpg"
          alt="AC Banner"
          width={1200}
          height={300}
          className="w-full h-[220px] object-cover rounded-2xl"
        />
      </div>

      {/* TITLE + ARROWS */}
      <div className="flex items-center justify-between mb-6">
        
        <h2 className="text-4xl font-bold">
          <span className="text-black">Great Deals On Air </span>
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Conditioner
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