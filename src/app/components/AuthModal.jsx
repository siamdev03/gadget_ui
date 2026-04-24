"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function AuthModal({ close }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      {/* MODAL BOX */}
      <div className="bg-white w-[400px] rounded-2xl p-6 relative shadow-xl">

        {/* CLOSE BUTTON */}
        <button
          onClick={close}
          className="absolute top-3 right-3 text-gray-500"
        >
          <X size={20} />
        </button>

        {/* TITLE */}
        <h2 className="text-xl font-semibold text-center mb-6">
          {isLogin ? "Sign In" : "Create Account"}
        </h2>

        {/* FORM */}
        <form className="space-y-4">

          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-3 rounded-lg"
            />
          )}

          <input
            type="text"
            placeholder="Email or phone number"
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 rounded-lg"
          />

          {isLogin && (
            <p className="text-sm text-right text-gray-500 cursor-pointer">
              Forgot Password?
            </p>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-3 rounded-full hover:bg-orange-600 transition"
          >
            {isLogin ? "Sign In" : "Register"}
          </button>
        </form>

        {/* SWITCH */}
        <p className="text-sm text-center mt-4">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-orange-500 cursor-pointer ml-1"
          >
            {isLogin ? "Create Account" : "Login"}
          </span>
        </p>

      </div>
    </div>
  );
}