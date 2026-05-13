import React from 'react'
import { assets } from '../assets/assets'

const Bottam = () => {
  return (
    <div className="relative px-8 py-12">
    <img className="w-full h-auto" src={assets. bottom_banner_image2} alt="Promotional Banner" />
  
    <div className="absolute top-1/4 left-1/2 flex flex-col gap-6 text-white max-w-xl">
      <h1 className="text-4xl text-primary font-bold">Why Choose Our Dairy Products?</h1>
  
      <div className="flex items-start gap-4">
        <img src={assets.delivery_truck_icon} alt="Fast Delivery" className="w-10 h-10" />
        <div className='flex items-center gap-4'>
          <h3 className="text-xl text-black font-semibold">Quick Delivery</h3>
          <p className="text-md text-gray-500">Fresh milk and dairy products delivered to your doorstep</p>
        </div>
      </div>
  
      <div className="flex items-start gap-4">
        <img src={assets.leaf_icon} alt="Fresh Dairy" className="w-10 h-10" />
        <div className='flex items-center gap-4'>
          <h3 className="text-xl text-black font-semibold">Farm Fresh Quality</h3>
          <p className="text-md text-gray-500">Sourced directly from local farms for maximum freshness</p>
        </div>
      </div>
  
      <div className="flex items-start gap-4">
        <img src={assets.coin_icon} alt="Affordable Price" className="w-10 h-10" />
        <div className='flex items-center gap-4'>
          <h3 className="text-xl text-black font-semibold">Best Prices</h3>
          <p className="text-md text-gray-500">Premium dairy products at affordable prices</p>
        </div>
      </div>
  
      <div className="flex items-start gap-4">
        <img src={assets.trust_icon} alt="Trusted Service" className="w-10 h-10" />
        <div className='flex items-center gap-4'>
          <h3 className="text-xl text-black  font-semibold">Trusted Quality</h3>
          <p className="text-md text-gray-500">Preferred by thousands of happy dairy customers</p>
        </div>
      </div>
    </div>
  </div>
  
  )
}

export default Bottam;