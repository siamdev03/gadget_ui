"use client";

import Image from "next/image";
import Link from "next/link";

export default function FeaturedCategories() {
  const categories = [
    { name: "Mobile Phone", img: "/cat/mobile.png", link: "/mobile" },
    { name: "Home Appliances", img: "/cat/home.png", link: "/home-appliances" },
    { name: "Tablet & Accessories", img: "/cat/tablet.png", link: "/tablet" },
    { name: "Wired Headphone", img: "/cat/wired.png", link: "/wired-headphone" },
    { name: "Laptop", img: "/cat/laptop.png", link: "/laptop" },
    { name: "Airpods", img: "/cat/airpods.png", link: "/airpods" },
    { name: "Wireless Headphone", img: "/cat/wireless.png", link: "/wireless-headphone" },
    { name: "Headphone", img: "/cat/headphone.png", link: "/headphone" },

    { name: "Smart Watch", img: "/cat/watch.png", link: "/watch" },
    { name: "Speakers", img: "/cat/speaker.png", link: "/speaker" },
    { name: "Starlink", img: "/cat/starlink.png", link: "/starlink" },
    { name: "Adapter", img: "/cat/adapter.png", link: "/adapter" },
    { name: "Cables", img: "/cat/cable.png", link: "/cable" },
    { name: "Hubs & Docks", img: "/cat/hub.png", link: "/hub" },
    { name: "Wireless Charger", img: "/cat/charger.png", link: "/charger" },
    { name: "Smart Pen", img: "/cat/pen.png", link: "/pen" },
  ];

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">

      {/* TITLE */}
      <h2 className="text-4xl font-bold mb-8">
        <span className="text-black">Featured </span>
        <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Categories
        </span>
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-8 text-center">

        {categories.map((cat, i) => (
          <Link key={i} href={cat.link}>
            <div className="flex flex-col items-center gap-3 cursor-pointer group">

              {/* 🔥 ICON BOX (UPDATED) */}
              <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl shadow-sm group-hover:shadow-md transition">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </div>

              <p className="text-sm text-gray-700 group-hover:text-black transition">
                {cat.name}
              </p>

            </div>
          </Link>
        ))}

      </div>
    </div>
  );
}