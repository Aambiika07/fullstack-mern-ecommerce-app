
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ShopContextProvider from './context/Shopcontext'; 
import Home from './pages/Home';
import About from './pages/About';
import Collection from './pages/Collection';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import PlaceOrder from './pages/PlaceOrder';
import Orders from './pages/Orders';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <ShopContextProvider>
      <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
        <Navbar /> 
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Collection' element={<Collection />} />
          <Route path='/About' element={<About />} />
          <Route path='/Contact' element={<Contact />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/Cart' element={<Cart />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/Place-Order' element={<PlaceOrder />} />
          <Route path='/Orders' element={<Orders />} /> 
        </Routes>
      </div>
    </ShopContextProvider>
  );
};

export default App;