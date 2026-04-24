"use client";

import { ChevronRight } from "lucide-react";

export default function CategoryBar() {

  const menuData = {
    "Apple Products": [
      "iPhone","iPad","MacBook","Mac mini","Power Adapter",
      "AirPods","EarPods","Apple Watch","AirTag","iMac","Mac Studio","AirPods Max"
    ],

    "Phones": [
      "iPhone","Samsung","Google","Motorola","Xiaomi","Honor",
      "OnePlus","iqoo","realme","Nothing","Huawei","Oppo","vivo","Nokia"
    ],

    "Tablets & Accessories": [
      "iPad","Xiaomi Pad","Samsung Tab","Amazon Tab","HONOR Tab",
      "Smart Pen","Hubs & Docks","Cover & Cases","Screen Protectors"
    ],

    "Computer & Laptops": [
      "Laptops","Hubs & Docks","Monitor","Keyboard","Mouse",
      "Mouse Pad","Printer & Scanner","Storage","Microphone"
    ],

    "Gadgets & Accessories": [
      "Audio","Cover & Protectors","Cables","Chargers","Power Bank",
      "Smart Tag","Wireless Charger","Multiplugs","Car Accessories",
      "Gaming","Smart Gadgets"
    ],

    "Home Appliances": [
      "Kitchen Appliances","Air Conditioner","TV","Clock","Power Station",
      "Charger Fan","Geyser","Room Heater","Iron","Vacuum Cleaner",
      "Lighting","Smart Scale"
    ],

    "Lifestyle & Travel": [
      "Smart Watch","Watch","Smart Band","Watch Accessories",
      "Trimmer","Hair Dryer","Straightener","Bag"
    ],

    "Camera & Networking": [
      "Smart TV Box","Wi-Fi Router","Camera","Starlink",
      "Projector","Drone","Tripods & Monopods","Gimbal"
    ]
  };

  const categories = Object.keys(menuData);

  return (
    <div className="w-full bg-gray-100 text-gray-800 border-b">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center gap-6 text-sm overflow-visible">

        {categories.map((item, index) => (
          <div key={index} className="relative group">

            {/* MENU BUTTON */}
            <div className="flex items-center gap-1 cursor-pointer whitespace-nowrap hover:text-orange-500">
              {item}
              <span className="text-xs">▾</span>
            </div>

            {/* 🔥 MEGA MENU */}
            <div className="
              absolute left-0 top-full mt-2 w-[260px]
              bg-white shadow-xl rounded-xl p-4 z-[999]

              opacity-0 translate-y-3
              pointer-events-none

              transition-all duration-300 ease-out

              group-hover:opacity-100
              group-hover:translate-y-0
              group-hover:pointer-events-auto
            ">

              {menuData[item].map((subItem, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  <span>{subItem}</span>

                  {/* 👉 optional arrow */}
                  {(subItem.includes("Laptops") ||
                    subItem.includes("Audio") ||
                    subItem.includes("Camera") ||
                    subItem.includes("Watch")) && (
                    <ChevronRight size={16} />
                  )}

                </div>
              ))}

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}