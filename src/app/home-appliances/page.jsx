"use client";

import Topbar from "../components/Topbar";
import CategoryBar from "../components/CategoryBar";
import Footer from "../components/Footer";
import Image from "next/image";

export default function HomeAppliancesPage() {
  const products = Array.from({ length: 24 });

  return (
    <div className="bg-gray-100">

      {/* HEADER */}
      <Topbar />
      <CategoryBar />

      {/* 🔥 BANNER */}
      <div className="max-w-7xl mx-auto px-4 mt-4">
        <div className="bg-white rounded-xl overflow-hidden flex items-center justify-center">
          <Image
            src="/banner2.jpg"
            alt="banner"
            width={1200}
            height={200}
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* TITLE */}
      <div className="max-w-7xl mx-auto px-4 mt-4 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Home Appliances</h2>
        <p className="text-sm text-gray-500">Showing (1030 items)</p>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto px-4 mt-4 grid grid-cols-12 gap-6">

        {/* 🔥 LEFT FILTER */}
        <div className="col-span-3 bg-white rounded-xl p-4 h-fit space-y-6">

          <h3 className="font-semibold">Filters</h3>

          {/* PRICE */}
          <div>
            <p className="text-sm font-medium mb-2">Price Range</p>
            <input type="range" className="w-full" />
          </div>

          {/* SIZE */}
          <div>
            <p className="text-sm font-medium mb-2">Size</p>
            {["32 inch", "43 inch", "55 inch"].map((item, i) => (
              <label key={i} className="block text-sm">
                <input type="checkbox" className="mr-2" />
                {item}
              </label>
            ))}
          </div>

          {/* BRAND */}
          <div>
            <p className="text-sm font-medium mb-2">Brands</p>
            {["Samsung", "Xiaomi", "LG", "Walton"].map((item, i) => (
              <label key={i} className="block text-sm">
                <input type="checkbox" className="mr-2" />
                {item}
              </label>
            ))}
          </div>

        </div>

        {/* 🔥 PRODUCT GRID */}
        <div className="col-span-9">

          {/* SORT BAR */}
          <div className="flex justify-end mb-3">
            <select className="border px-3 py-1 rounded-md text-sm">
              <option>Sort by</option>
              <option>Low to High</option>
              <option>High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-3 gap-4">

            {products.map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <Image
                  src="/banner1.jpg"
                  alt="product"
                  width={200}
                  height={200}
                  className="w-full h-[150px] object-contain"
                />

                <h4 className="text-sm mt-3 line-clamp-2">
                  Xiaomi Rechargeable Fan
                </h4>

                <p className="font-semibold mt-1">৳ 2,500</p>

                <button className="mt-3 w-full border py-2 rounded-full text-sm hover:bg-black hover:text-white transition">
                  Shop Now
                </button>
              </div>
            ))}

          </div>

          {/* 🔥 PAGINATION */}
          <div className="flex justify-center mt-6 gap-2">
            <button className="px-3 py-1 border rounded">Prev</button>
            <button className="px-3 py-1 bg-orange-500 text-white rounded">1</button>
            <button className="px-3 py-1 border rounded">2</button>
            <button className="px-3 py-1 border rounded">3</button>
            <button className="px-3 py-1 border rounded">Next</button>
          </div>

        </div>

      </div>

      {/* 🔥 BOTTOM CONTENT */}
      <div className="max-w-7xl mx-auto px-4 mt-10 space-y-4 text-sm text-gray-700">
        <h3 className="text-lg font-semibold">
          Home Appliances Price in Bangladesh
        </h3>
        <p>
          Home appliances help make life easier. Choose from top brands
          like Samsung, Xiaomi, Walton, LG and more.
        </p>

        <h3 className="text-lg font-semibold">
          Best place to buy Home Appliances
        </h3>
        <p>
          Apple Gadgets ensures best price, warranty and fast delivery.
        </p>

        <h3 className="text-lg font-semibold">FAQ</h3>
        <p>Which brands are best? → Samsung, LG, Xiaomi.</p>
      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}