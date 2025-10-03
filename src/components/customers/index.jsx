import React, { useEffect, useRef, useState } from 'react'
import { Castomers4,Castomer1, Castomer2, Castomer3, ProductImage, Adimage,TwofaceImage } from '../../assets';

const Customers = () => {
    const imageRef = useRef(null)
    const [imageHeight, setImageHeight] = useState(0)

    useEffect(() => {
        const updateHeightFromImage = () => {
            if (imageRef.current) {
                setImageHeight(imageRef.current.offsetHeight || 0)
            }
        }

        updateHeightFromImage()
        window.addEventListener('resize', updateHeightFromImage)
        return () => window.removeEventListener('resize', updateHeightFromImage)
    }, [])

    const products = [
        { image: Castomers4 },
        { image: Castomer2 },
        { image: Castomer3 },
        { image: Castomer2 },
        { image: Castomer1 },
        { image: Castomer3 },
        { image: Castomer1 },
  
      ];
  return (

<div className=' flex flex-col gap-10'>
<div className="w-full  rounded-3xl shadow-sm border border-orange-100 ">
  <div className="flex w-full">
    {/* Left: Image */}
    <div className="w-[50%]  flex">
      <div className="h-[600px] w-[80%] rounded-tl-2xl rounded-bl-2xl overflow-hidden">
        <img ref={imageRef} src={TwofaceImage} alt="hero" className="w-full h-full object-cover" onLoad={() => setImageHeight(imageRef.current ? imageRef.current.offsetHeight : 0)} />
      </div>
      <div className="">
  <div className="w-[100px] h-[600px] overflow-hidden bg-orange-500  flex items-center justify-center" style={{ height: imageHeight || 'auto' }}>
    <div className="v-marquee-track text-white font-bold text-[10px] tracking-wider animate-marquee">
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
      <span className="v-marquee-item block">YOU ARE YOUR BEST PROJECT</span>
    </div>
  </div>
</div>
    </div>



    {/* Right: Content */}
    <div className="w-[40%] flex items-end pb-10">
      <div className="pl-1 pr-1">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
          <span className="text-orange-600">MADE TO PLUMP,</span>
          <br />
          <span className="text-orange-600">MADE FOR</span>
          <br />
          <span className='text-orange-600'>

          EVERYONE
          </span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-gray-600 leading-relaxed">
          We’re here to empower you to celebrate your natural beauty and have fun while
          doing it. That’s why we created clean and conscious plumpers that you can
          feel good about obsessing over.
        </p>
        <button className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 border-orange-600 text-orange-600 font-semibold hover:bg-orange-600 hover:text-white transition-colors">
          DISCOVER MORE
        </button>
      </div>
    </div>
  </div>
</div>

<div>
    <div className='w-full flex pb-5 justify-between'>
        <h1 className='text-[40px] font-bold text-orange-500'>@project_cosmetics</h1>
        <button className='text-[20px] text-orange-500 border-1 border-orange-500 rounded-full flex items-center justify-center  font-bold px-10 '>FOLLOWS US</button>
    </div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-7 gap-6 ">
  {products.map((product, index) => (
    <div
      key={index}
      className="relative group rounded-2xl p-2 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <img
        className="w-full h-64 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
        src={product.image}
        alt={product.title}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
        <h2 className="text-white text-lg font-semibold">{product.title}</h2>
      </div>
    </div>
  ))}
</div>
</div>
</div>

  
  )
}

export default Customers
