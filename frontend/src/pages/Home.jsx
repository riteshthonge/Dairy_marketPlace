import React from "react";
import { assets } from "../assets/assets";
import Categories from "../components/Categories";
import BestSellerCom from "../components/BestSellerCom";
import Bottam from "../components/Bottam";
import Subscribe from "../components/Subscribe";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="mt-20">
      <div className="px-10 py-10 relative">
        <img src={assets.main_banner_bg2} alt="" />
        <div className="absolute top-40 left-24 px-4">
          <h1 className="text-5xl font-bold text leading-tight text-Start">
            Pure Dairy Goodness,
            <br />
            Fresh from Farm to Home!
          </h1>
          <div className="flex items-center my-12 gap-6">
            <button className="bg-primary-dull text-white border-0 outline-0 px-6 rounded-md py-2 ">
              Shop Dairy Products{" "}
            </button>
            <p className="text-2xl">Explore Fresh Range</p>
            <img className="w-8 h-8" src={assets.black_arrow_icon} alt="" />
          </div>
        </div>
      </div>

      <Categories/>
      <BestSellerCom/>
      <Bottam/>
      <Subscribe/>
      <Footer/>
      
    </div>
  );
};

export default Home;