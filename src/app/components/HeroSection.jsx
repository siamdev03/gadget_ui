"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroSection() {
  const images = [
    "/hero/1.jpg",
    "/hero/2.jpg",
    "/hero/3.jpg",
    "/hero/4.jpg",
    "/hero/5.jpg",
    "/hero/6.jpg",
  ];

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // 👉 Auto Slide
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000); // 3 sec

    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="max-w-7xl mx-auto mt-4 px-4">
      <div className="grid grid-cols-3 gap-4">
        
        {/* SLIDER */}
        <div
          className="col-span-2 relative bg-gray-100 rounded-xl overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* IMAGE */}
          <Image
            src={images[current]}
            alt="hero"
            width={1200}
            height={500}
            className="w-full h-[380px] object-cover transition-all duration-500"
          />

          {/* LEFT ARROW */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full hover:bg-white"
          >
            <ChevronLeft />
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full hover:bg-white"
          >
            <ChevronRight />
          </button>

          {/* DOTS */}
          <div className="absolute bottom-3 w-full flex justify-center gap-2">
            {images.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 w-2 rounded-full cursor-pointer transition ${
                  current === i
                    ? "bg-orange-500 w-4"
                    : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT BANNERS */}
        <div className="flex flex-col gap-4">
          <Image
            src="/banner1.jpg"
            alt="banner"
            width={400}
            height={180}
            className="rounded-xl object-cover w-full h-auto"
          />
          <Image
            src="/banner2.jpg"
            alt="banner"
            width={400}
            height={180}
            className="rounded-xl object-cover h-[180px]"
          />
        </div>

      </div>
    </div>
  );
}