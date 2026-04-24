import Image from "next/image";
import { Phone, Mail, MapPin, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 mt-20 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* LOGO + CONTACT */}
          <div>
            <Image
              src="/logo.png"
              alt="logo"
              width={150}
              height={50}
              className="mb-4"
            />

            <div className="flex items-center gap-2 mb-2">
              <Phone size={16} />
              <span className="text-sm">Phone Number</span>
            </div>
            <p className="text-sm mb-3">09678148148</p>

            <div className="flex items-center gap-2 mb-2">
              <Mail size={16} />
              <span className="text-sm">Email Address</span>
            </div>
            <p className="text-sm mb-4">contact@applegadgetsbd.com</p>

            {/* ✅ FIXED APP BUTTONS */}
            <div className="flex gap-3">
              
              
            </div>
          </div>

          {/* LOCATION */}
          <div>
            <h3 className="text-white font-semibold mb-4">LOCATION</h3>

            {[
              "Bashundhara City Shopping Complex",
              "Jamuna Future Park",
              "AG Care | Bashundhara",
              "AG Care | Jamuna Future Park",
            ].map((item, i) => (
              <div key={i} className="flex gap-2 mb-3">
                <MapPin size={16} className="mt-1 text-orange-500" />
                <p className="text-sm">{item}</p>
              </div>
            ))}
          </div>

          {/* ABOUT */}
          <div>
            <h3 className="text-white font-semibold mb-4">ABOUT US</h3>

            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Corporate</li>
              <li>Order Tracking</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Contact Us</li>
              <li>FAQs</li>
            </ul>
          </div>

          {/* POLICY */}
          <div>
            <h3 className="text-white font-semibold mb-4">POLICY</h3>

            <ul className="space-y-2 text-sm">
              <li>Privacy Policy</li>
              <li>EMI Policy</li>
              <li>Warranty Policy</li>
              <li>Exchange Policy</li>
              <li>Delivery Policy</li>
              <li>Refund Policy</li>
              <li>Return Policy</li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-center md:text-left">
            © 2026 Thanks From Apple Gadgets | All rights reserved
          </p>

          <div className="flex items-center gap-4">
            
            {/* WhatsApp */}
            <button className="bg-green-500 hover:bg-green-600 transition text-white px-4 py-2 rounded-full text-sm">
              WhatsApp
            </button>

            {/* SOCIAL */}
            <div className="flex gap-3">
              {[1, 2, 3].map((_, i) => (
                <div
                  key={i}
                  className="w-9 h-9 border border-gray-600 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer"
                >
                  <Globe size={16} />
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}