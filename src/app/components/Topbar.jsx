"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, User } from "lucide-react";
import AuthModal from "./AuthModal"; // 👈 import modal

export default function Topbar() {
  // 🔥 STEP 1: Modal State
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="w-full bg-black border-b border-gray-700 px-6 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="logo"
            width={140}
            height={40}
            className="object-contain"
          />
        </div>

        {/* SEARCH */}
        <div className="w-[40%]">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-5 py-2 rounded-full bg-gray-800 text-white outline-none"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 text-white text-sm">
          
          {/* CART */}
          <div className="relative cursor-pointer">
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-orange-500 text-xs px-1 rounded-full">
              0
            </span>
          </div>

          {/* USER ICON */}
          <User
            size={22}
            className="cursor-pointer"
            onClick={() => setShowModal(true)} // 👈 OPEN MODAL
          />
        </div>
      </div>

      {/* 🔥 MODAL SHOW */}
      {showModal && <AuthModal close={() => setShowModal(false)} />}
    </>
  );
}