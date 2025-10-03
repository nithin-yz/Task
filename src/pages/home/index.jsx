import React from "react";
import Navbar from "../../components/navbar";
import { HeroImage } from "../../assets";
import Hero from "../../components/hero";
import About from "../../components/about";
import Carousel from "../../components/caroseal";
import Brand from "../../components/brands";
import Product from "../../components/products";
import Customers from "../../components/customers";
const index = () => {
  return (
    <div className="flex flex-col gap-15">

        <div>
          <Navbar />
        </div>
                           {/* <Hero/> */}
    
      <div>
        <About />
      </div>

      <div className="mt-10">
        <Carousel />
      </div>
      <div>
        <Brand />
      </div>
      <div>
        <Product />
      </div>
      <div>
        <Customers />
      </div>
    </div>
  );
};

export default index;
