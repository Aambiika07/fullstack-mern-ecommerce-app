import React from 'react'
import Hero from '../components/Hero';
import Latestcollection from '../components/Latestcollection';

const Home = () => {
  return (
    <div className='py-8'>
      <Hero/>
        <Latestcollection /> 
         <section className="text-center my-16">
         <h2 className="text-3xl font-bold text-gray-800 mb-4">Explore More</h2>
        <p className="text-lg text-gray-600">Check out our full collection for more amazing products!</p>
   </section>
    </div>
  )
}

export default Home;
