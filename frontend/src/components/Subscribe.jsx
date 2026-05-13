import React from 'react'

const Subscribe = () => {
  return (
    <div>
      <div className='flex flex-col gap-3 items-center justify-center m-3 '>
        <h1 className='text-3xl font-semibold'>Never Miss a Deal!</h1>
        <p className='text-gray-500'>Subscribe to get latest Offers,new arrivals,and exclusice discount </p>
        <p className='flex items-center'><input className='border border-gray-400 outline-0 h-12 px-12 rounded-sm text-gray-500 'placeholder='Enter your email id' type="text" />    <button className='border-0 bg-primary rounded-sm text-xl h-12 text-white px-4 py-1 '>Subscribe</button></p>
      </div>
    </div>
  )
}

export default Subscribe;
