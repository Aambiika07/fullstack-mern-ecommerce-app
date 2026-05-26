
import React, { useState } from 'react';
import { assets } from '../assets/assets.js';
import { Link, NavLink } from 'react-router-dom';
import searchIcon from "../assets/search-icon.jpg"; 
import logoImage from "../assets/a.jpg";      
import cartIcon from "../assets/cart-icon.jpg";    

const Navbar = () => {
  const [visible, setVisible] = useState(false); 
  return (
    <div className='flex items-center justify-between py-5 font-medium'>

      <Link to = '/' ><img src={logoImage} className='w-36' alt="Store Logo" /></Link>
      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <NavLink to='/' className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-purple-600' : ''}` 
        }>
          <p>HOME</p>
          <hr className={`w-2/4 border-none h-[1.5px] ${isActive => isActive ? 'bg-purple-600' : 'bg-gray-700'}`} />
        </NavLink>
        <NavLink to='/Collection' className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-purple-600' : ''}`
        }>
          <p>COLLECTION</p>
          <hr className={`w-2/4 border-none h-[1.5px] ${isActive => isActive ? 'bg-purple-600' : 'bg-gray-700'}`} />
        </NavLink>
        <NavLink to='/About' className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-purple-600' : ''}`
        }>
          <p>ABOUT US</p>
          <hr className={`w-2/4 border-none h-[1.5px] ${isActive => isActive ? 'bg-purple-600' : 'bg-gray-700'}`} />
        </NavLink>
        <NavLink to='/Contact' className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-purple-600' : ''}`
        }>
          <p>CONTACT</p>
          <hr className={`w-2/4 border-none h-[1.5px] ${isActive => isActive ? 'bg-purple-600' : 'bg-gray-700'}`} />
        </NavLink>
         <NavLink to='/Login' className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? 'text-purple-600' : ''}`
        }>
          <p>LOGIN</p>
          <hr className={`w-2/4 border-none h-[1.5px] ${isActive => isActive ? 'bg-purple-600' : 'bg-gray-700'}`} />
      </NavLink>
      </ul>

      <div className='flex items-center gap-6'>
        <img src={searchIcon} className='w-5 cursor-pointer' alt="Search Icon" />
        <img onClick={() => setVisible(true)} src={cartIcon} className='w-5 cursor-pointer' alt="Cart Icon" />
      </div>

      <div className={`fixed top-0 right-0 h-full bg-white shadow-xl overflow-hidden transition-all duration-300 z-50 ${visible ? 'w-full max-w-sm' : 'w-0'}`}>
        <div className='flex flex-col text-gray-600'>
         
          <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-4 border-b cursor-pointer bg-gray-100'>
           
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <p className='font-semibold'>Back</p>
          </div>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b hover:bg-gray-50' to='/'>HOME</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b hover:bg-gray-50' to='/Collection'>COLLECTION</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b hover:bg-gray-50' to='/About'>ABOUT</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b hover:bg-gray-50' to='/Contact'>CONTACT</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b hover:bg-gray-50' to='/Login'>LOGIN</NavLink>
          <NavLink onClick={() => setVisible(false)} className='py-3 pl-6 border-b hover:bg-gray-50' to='/Cart'>CART</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
