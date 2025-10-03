import React from 'react'
import {Adimage, Product1,Product2,Product3,Brand1,Brand2,Brand3} from "../../assets"
import { ArrowRight } from "lucide-react"

const Brands = () => {
  const products = [Product1, Product2, Product3]
  const [activeIndex, setActiveIndex] = React.useState(0)
  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % products.length)
  }
  return (
    <>
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6  p-4 sm:p-6 md:p-8 rounded-3xl">
        {/* Left: Hero Ad Image with overlay text */}
        <div className="relative rounded-2xl overflow-hidden">
          <img src={Adimage} alt="Ad" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-black/0" />

          <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
            <span className="inline-block bg-orange-500 text-white text-[10px] sm:text-xs font-extrabold px-3 py-1 rounded-full tracking-wide">
              TRENDING ON TIKTOK
            </span>
            <h2 className="font-extrabold text-white leading-none text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              YOUR LIPS
            </h2>
            <h2 className="font-extrabold text-white leading-none text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-2">
              BUT JUICIER
            </h2>
          </div>

          <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 text-white">
          
          </div>
        </div>

        {/* Right: Product Card */}
        <div className="relative bg-white rounded-2xl p-6 sm:p-8  flex flex-col">
          <div className="flex-1 grid place-items-center">
            <img src={products[activeIndex]} alt="PLUMP JUICE" className="max-h-56 object-contain" />
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-lg sm:text-xl">PLUMP JUICE</h3>
            <p className="text-gray-600 mt-1">Coconut • Clear</p>
            <p className="mt-2 font-semibold">£18.00</p>

            <button className="mt-4 inline-flex items-center justify-center px-5 py-2 rounded-full bg-orange-500 text-white font-semibold">
              ADD TO CART
            </button>
          </div>

          <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full border border-orange-400 text-orange-600 grid place-items-center">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>

    <div className="marquee-wrapper w-full overflow-hidden py-5 select-none">
      <div className="marquee-track flex items-center gap-8">
        <img src={Brand1} alt="Brand 1" className="marquee-item h-10 object-contain" />
        <span className="marquee-dot" />
        <img src={Brand2} alt="Brand 2" className="marquee-item h-10 object-contain" />
        <span className="marquee-dot" />
        <img src={Brand3} alt="Brand 3" className="marquee-item h-10 object-contain" />
        <span className="marquee-dot" />
        <img src={Brand1} alt="Brand 1" className="marquee-item h-10 object-contain" />
        <span className="marquee-dot" />
        <img src={Brand2} alt="Brand 2" className="marquee-item h-10 object-contain" />
        <span className="marquee-dot" />
        <img src={Brand3} alt="Brand 3" className="marquee-item h-10 object-contain" />
      </div>
    </div>
    </>
  )
}

export default Brands
