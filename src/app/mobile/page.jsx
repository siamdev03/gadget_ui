import Topbar from "../components/Topbar";
import CategoryBar from "../components/CategoryBar";
import Footer from "../components/Footer";
import Image from "next/image";

export default function MobilePage() {
  const products = Array.from({ length: 18 });

  return (
    <div className="bg-gray-100">

      {/* HEADER */}
      <Topbar />
      <CategoryBar />

      {/* HERO BANNER */}
      <div className="max-w-7xl mx-auto px-4 mt-4">
        <div className="bg-white rounded-xl overflow-hidden">
          <Image
            src="/banner1.jpg"
            alt="banner"
            width={1200}
            height={200}
            className="w-full h-[180px] object-cover"
          />
        </div>
      </div>

      {/* TITLE */}
      <div className="max-w-7xl mx-auto px-4 mt-4">
        <h2 className="text-2xl font-semibold">Mobile Phone</h2>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto px-4 mt-4 grid grid-cols-12 gap-6">

        {/* LEFT FILTER */}
        <div className="col-span-3 bg-white rounded-xl p-4 h-fit">

          <h3 className="font-semibold mb-3">Filters</h3>

          {/* PRICE */}
          <div className="mb-4">
            <p className="text-sm font-medium mb-2">Price Range</p>
            <input type="range" className="w-full" />
          </div>

          {/* STORAGE */}
          <div className="mb-4">
            <p className="text-sm font-medium mb-2">Storage</p>
            {["64GB", "128GB", "256GB"].map((item, i) => (
              <label key={i} className="block text-sm">
                <input type="checkbox" className="mr-2" />
                {item}
              </label>
            ))}
          </div>

          {/* BRAND */}
          <div>
            <p className="text-sm font-medium mb-2">Brand</p>
            {["Samsung", "Xiaomi", "Apple", "Realme"].map((item, i) => (
              <label key={i} className="block text-sm">
                <input type="checkbox" className="mr-2" />
                {item}
              </label>
            ))}
          </div>

        </div>

        {/* RIGHT PRODUCTS */}
        <div className="col-span-9 grid grid-cols-3 gap-4">

          {products.map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <Image
                src="/banner2.jpg"
                alt="product"
                width={200}
                height={200}
                className="w-full h-[150px] object-contain"
              />

              <h4 className="text-sm mt-3">
                Galaxy S25 Ultra 5G
              </h4>

              <p className="font-semibold mt-1">৳ 1,33,000</p>

              <button className="mt-3 w-full border py-2 rounded-full text-sm hover:bg-black hover:text-white transition">
                Shop Now
              </button>
            </div>
          ))}

        </div>

      </div>

      {/* TEXT CONTENT (BOTTOM) */}
      <div className="max-w-7xl mx-auto px-4 mt-10 text-sm text-gray-700 space-y-4">
        <h3 className="text-lg font-semibold">
          Mobile Phone Price in Bangladesh
        </h3>
        <p>
          Find your perfect smartphone from top brands like Samsung, Apple,
          Xiaomi, Realme and more. Choose based on your budget and needs.
        </p>
      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}