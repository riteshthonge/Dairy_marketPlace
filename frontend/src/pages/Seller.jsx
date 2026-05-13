import React, { useState } from "react";
import { assets } from "../assets/assets";
import AddProduct from "../components/AddProduct";
import ProductList from "../components/ProductList";
import OrderList from "../components/orderList";

const Seller = () => {
  const [buttonIndex, setButtonIndex] = useState(0);
  const buttons = [
    { id: 0, label: "Add Product" },
    { id: 1, label: "Product List" },
    { id: 2, label: "Order List" },
  ];

  return (
    <div className="flex">
      
      <div className="w-1/6 border border-gray-400 flex flex-col p-2 fixed top-[64px] left-0 h-[calc(100vh-64px)] bg-white z-40">
        {buttons.map((item, index) => (
          <div
            onClick={() => setButtonIndex(index)}
            key={index}
            className={`flex gap-4 items-center p-3 my-2 border rounded-lg cursor-pointer transition-all duration-300 transform ${
              index === buttonIndex
                ? "bg-green-50 border-green-500 shadow-md shadow-green-200 scale-105"
                : "hover:shadow-md hover:scale-[1.02]"
            }`}
          >
            <img src={assets.add_icon} alt="" className="w-6 h-6" />
            <p className="text-green-800 font-medium">{item.label}</p>
          </div>
        ))}
      </div>

      
      <div className="w-5/6 ml-[16.66%] mt-[64px] p-4">
        {buttonIndex === 0 && <AddProduct />}
        {buttonIndex === 1 && <ProductList />}
        {buttonIndex === 2 && <OrderList/>}
      </div>
    </div>
  );
};

export default Seller;
