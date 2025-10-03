import React, { useMemo, useState } from "react";
import {
  ProductImage,
  Product1,
  Product2,
  Product3,
  Teath,
} from "../../assets";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Index = () => {
  const products = useMemo(
    () => [
      {
        id: 1,
        title: "PLUMP JUICE",
        price: "£18.00",
        img: Product1,
        colors: ["bg-gray-200", "bg-pink-300"], // 2 colors
      },
      {
        id: 2,
        title: "MATTE PRIMER",
        price: "£16.00",
        img: Product2,
        colors: ["bg-gray-200", "bg-pink-300", "bg-red-500"], // 3 colors
      },
      {
        id: 3,
        title: "PLUMP & FILL",
        price: "£16.00",
        img: Product3,
        colors: [
          "bg-gray-200",
          "bg-pink-300",
          "bg-red-500",
          "bg-purple-500",
          "bg-yellow-400",
        ], // 5 colors
      },
      { id: 4, title: "PLUMP JUICE+", price: "£20.00", img: Product1 },
      { id: 5, title: "PRIMER PRO", price: "£19.00", img: Product2 },
    ],
    []
  );

  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState("right");

  const next = () => {
    setDirection("right");
    setStartIndex((prev) => (prev + 1) % products.length);
  };

  const prev = () => {
    setDirection("left");
    setStartIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const visible = useMemo(() => {
    const items = [];
    for (let i = 0; i < 3; i++) {
      items.push(products[(startIndex + i) % products.length]);
    }
    return items;
  }, [products, startIndex]);

  return (
    <div className="flex flex-col gap-10">
      <div className="w-full">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-orange-600 font-extrabold text-2xl sm:text-3xl md:text-4xl">
            BEST IN PLUMP
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="h-8 w-8 grid place-items-center border border-orange-500 text-orange-600 rounded-full"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              className="h-8 w-8 grid place-items-center border border-orange-500 text-orange-600 rounded-full"
            >
              {" "}
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-1 rounded-2xl overflow-hidden border border-orange-300 relative">
            <img
              src={ProductImage}
              alt="featured"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 left-3">
              <button className="px-4 py-1 bg-orange-600 text-white rounded-full text-sm font-semibold">
                SHOP ALL
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 carousel-anim ${
                direction === "right" ? "slide-from-right" : "slide-from-left"
              }`}
              key={startIndex}
            >
              {visible.map((p) => (
                <div
                  key={p.id}
                  className=" p-4 flex flex-col items-center "
                >
                  <div className=" rounded-2xl border border-orange-300 w-full grid place-items-center">
                    <img src={p.img} alt={p.title} className=" object-fit" />
                  </div>
                  <div className="w-full mt-3">
                    <h3 className="font-bold text-sm md:text-base">
                      {p.title}
                    </h3>
                    <p className="text-sm text-gray-600">Plumping lip care</p>
                    <p className="text-sm mt-1">{p.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {(
                        p.colors ?? ["bg-gray-200", "bg-pink-300", "bg-red-500"]
                      ).map((color, idx) => (
                        <span
                          key={idx}
                          className={`inline-block h-3 w-3 rounded-full ${color}`}
                        ></span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <img src={Teath} alt="" />
        <div className="w-full justify-center items-center flex">
        <div className=" gap-5 items-center justify-center flex flex-col">
          <h1 className="text-orange-500 text-5xl text-center font-bold">PRODUCTS PROVEN <br/> TO PLUMP</h1>
          <p className="text-center">
            Clean, conscious and clinically proven, our plumpers  deliver real
            results so you can plump <br/> up your beauty, naturally.
          </p>
          <button className="border-1 border-amber-500 px-5 py-1 rounded-full">SEE THE RESULTS</button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
