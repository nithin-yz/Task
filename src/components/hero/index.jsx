import React from 'react'
import { HeroImage } from '../../assets'


export default function Hero() {
  return (
    <section className="w-full max-w-[1100px] mx-auto mt-6 px-3">
      <div className="flex flex-col-reverse lg:flex-row items-center border border-orange-600 rounded-2xl overflow-hidden bg-white shadow-md min-h-[500px]">
        {/* LEFT: TEXT */}
        <div className="flex-1 flex flex-col items-start justify-center p-6 lg:pl-12 lg:pr-8">
          <h1 className="text-orange-500 font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            BIG LIPS, <br className="hidden md:block" /> BIGGER ENERGY
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-black mb-6">
            Our famous lip liner lines, fills and plumps so you can cheat your way to an instant lip lift.
          </p>
          <button className="px-5 py-2 border border-orange-600 rounded-full font-bold text-orange-600 hover:bg-orange-600 hover:text-white transition">
            Shop Plump & Fill
          </button>
        </div>
        {/* RIGHT: IMAGE */}
        <div className="flex-1 w-full h-[300px] lg:h-[500px] flex items-center justify-center relative bg-white">
          <img
            src={HeroImage}
            alt="Model"
            className="w-full h-full object-cover object-right lg:object-center"
            style={{ borderRadius: '0 0 0 0' }}
          />
        </div>
      </div>
    </section>
  );
}
