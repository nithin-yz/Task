import React from "react";
import { ProductImage } from "../../assets"; // replace with your actual imports

const Index = () => {
  const products = [
    { title: " SHOP ", p:"LIP",image: ProductImage },
    { title: "SHOP ",p:"FACE", image: ProductImage },
    { title: " SHOP",p:"KITS", image: ProductImage },
  ];

  return (
    <div className="flex flex-col gap-10">
    <div className="w-full  flex items-center px-6">
        <div className="flex w-full  md:flex-row flex-col items-center justify-between gap-5">
        {products.map(product => (
            <div className="relative">

                <img className=" w[200px] md:w-[430px] rounded-2xl" src={product.image} alt="" />
                <div className="absolute top-5 left-5">
                <h1 className="text-white text-[28px] ">
                    {product.title}
                </h1>
                <p className="text-white text-5xl font-bold">
                    {product.p}
                </p>
                </div>
            </div>

        ))}
    </div>
    </div>
    <div className="marquee-wrapper w-full overflow-hidden py-5 select-none">
      <div className="marquee-track flex items-center gap-8">
        <span className="marquee-dot" />
        <p className="marquee-item">CLINICALLY PROVEN TO PLUMP</p>
        <span className="marquee-dot" />
        <p className="marquee-item">100% NATURAL</p>
        <span className="marquee-dot" />
        <p className="marquee-item">VEGAN</p>
        <span className="marquee-dot" />
        <p className="marquee-item">CRUELTY-FREE</p>
        <span className="marquee-dot" />
        <p className="marquee-item">CERTIFIED</p>
        <span className="marquee-dot" />
        <p className="marquee-item">DERMATOLOGIST TESTED</p>
        <span className="marquee-dot" />
        <p className="marquee-item">NON-TOXIC</p>
        <span className="marquee-dot" />
        <p className="marquee-item">PARABEN-FREE</p>
        <span className="marquee-dot" />
        <p className="marquee-item">MADE WITH LOVE</p>
        <span className="marquee-dot" />
        <p className="marquee-item">CLINICALLY PROVEN TO PLUMP</p>
        <span className="marquee-dot" />
        <p className="marquee-item">100% NATURAL</p>
        <span className="marquee-dot" />
        <p className="marquee-item">VEGAN</p>
        <span className="marquee-dot" />
        <p className="marquee-item">CRUELTY-FREE</p>
        <span className="marquee-dot" />
        <p className="marquee-item">CERTIFIED</p>
      </div>
    </div>
    </div>
  );
};

export default Index;
