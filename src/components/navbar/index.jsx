import React, { useState } from 'react';
import { HeroImage } from '../../assets'; // adjust as needed

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <div className="max-w-[1100px] mx-auto rounded-2xl border border-orange-600 bg-white shadow-lg overflow-hidden">
        {/* Inner card padding */}
        <div className="p-4 sm:p-6 lg:p-10">

          {/* Shipping Banner */}
          <div className="w-full bg-orange-600 text-white font-bold text-center py-2 rounded-full text-[13px] sm:text-base md:text-lg mb-3">
            FREE UK SHIPPING ON ORDERS OVER £40
          </div>

          {/* Navbar */}
          <nav className="flex items-center justify-between rounded-full px-2 py-3 bg-white shadow-sm mb-7">
            <div className="flex gap-3 border border-orange-600 rounded-full px-3 py-1 bg-white">
              <button className="font-bold text-black hover:bg-orange-600 hover:text-white transition px-4 py-1">
                SHOP
              </button>
              <button className="font-bold text-black hover:bg-orange-600 hover:text-white transition px-4 py-1">
                ABOUT
              </button>
              <button className="font-bold text-black hover:bg-orange-600 hover:text-white transition px-4 py-1">
                LEARN
              </button>
            </div>
            <span className="text-orange-600 font-bold text-3xl tracking-widest">
              PROJECT
            </span>
            <div className="flex items-center gap-3">
              <button className="border border-orange-600 rounded-full font-bold text-black hover:bg-orange-600 hover:text-white transition px-4 py-1">
                SEARCH
              </button>
              <button className="border border-orange-600 rounded-full font-bold text-black px-4 py-1 flex items-center">
                CART
                <span className="border border-orange-600 ml-2 h-8 w-8 flex items-center justify-center rounded-full">
                  0
                </span>
              </button>
            </div>
          </nav>

          {/* Hero section */}
          <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-4 lg:gap-0">
            <div className="flex-1 flex flex-col justify-center pl-2 pr-2 lg:pl-8">
              <h1 className="text-orange-500 font-bold text-3xl sm:text-5xl lg:text-6xl mb-5 leading-tight">
                BIG LIPS,<br />BIGGER ENERGY
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-black mb-7">
                Our famous lip liner lines, fills and plumps so you can cheat your way to an instant lip lift.
              </p>
              <button className="mt-2 px-6 py-2 border-2 border-orange-600 rounded-full font-bold text-orange-600 hover:bg-orange-600 hover:text-white transition text-lg self-start md:self-center">
                SHOP PLUMP & FILL
              </button>
            </div>
            <div className="flex-1 max-w-[370px] lg:max-w-[420px] h-[370px] flex items-center justify-center">
              <img
                src={HeroImage}
                alt="Model"
                className="object-cover w-full h-full rounded-2xl"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
