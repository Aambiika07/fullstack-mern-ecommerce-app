
import React from 'react';
import { assets } from '../assets/assets'; 
const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row bg-white rounded-lg shadow-xl overflow-hidden my-8'>
      
     
      <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0 px-4'>
        <div className='text-[#141414] text-center sm:text-left'> 
          <div className='flex items-center gap-2 mb-2 justify-center sm:justify-start'> 
            <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p> 
            <p className='font-medium text-sm md:text-base uppercase tracking-wider'>OUR BESTSELLERS</p>
          </div>
          <h1 className='text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight text-gray-900 mb-4'>
            Latest Arrivals
          </h1>
          <div className='flex items-center gap-2 mt-4 justify-center sm:justify-start'> 
            <p className='font-semibold text-sm md:text-base uppercase text-purple-600 hover:text-purple-700 transition duration-300 cursor-pointer'>SHOP NOW</p>
            <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p> 
          </div>
        </div>
      </div>
      <img 
        className='w-full sm:w-1/2 object-cover h-auto sm:h-[400px]' 
        src={assets.imgv} 
        alt="New arrivals banner" 
        onError={(e) => { 
            e.target.onerror = null; 
            e.target.src = 'https://placehold.co/600x400/E0E0E0/333333?text=Image+Error';
        }}
      />
    </div>
  )
}

export default Hero;
