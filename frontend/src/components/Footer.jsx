import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="flex p-10 mt-20 flex-col gap-2 bg-green-50">
      <div className="flex ">
        <div className="flex-1">
         <img 
  src={assets.logo1} 
  alt="" 
  className="w-40 h-auto object-contain"
/>
          <p className="max-w-[30%] m-10 text-gray-600">
            We deliver fresh dairy products like milk, butter, cheese, and more
            straight from farm to your doorstep. Trusted by thousands, we make
            your daily dairy shopping simple, fresh, and affordable.
          </p>
        </div>

        <div className="flex gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-xl font-medium">Quick Links</h1>

            <ul className="text-gray-600">
              <li>Home</li>
              <li>Best Sellers</li>
              <li>Offers & Deals</li>
              <li>Contact Us</li>
              <li>FAQs</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-xl font-medium">Customer Support</h1>

            <ul className="text-gray-600">
              <li>Delivery Information</li>
              <li>Return & Refund Policy</li>
              <li>Payment Methods</li>
              <li>Track Orders</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-xl font-medium">Follow Us</h1>

            <ul className="text-gray-600">
              <li>Instagram</li>
              <li>Facebook</li>
              <li>Twitter</li>
              <li>YouTube</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="text-center text-lg">
        <p>© 2025 RiteshThonge.dev All Rights Reserved</p>
      </div>
    </div>
  );
};

export default Footer;