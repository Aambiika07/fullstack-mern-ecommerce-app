import React, { useContext, useEffect, useState } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import Title from './Title'; 
import ProductItem from './ProductItem';

const Latestcollection = () => {
    const { products } = useContext(Shopcontext);
    const [latestProducts, setLatestProducts] = useState([]);
    useEffect(() => {
        if (products && products.length > 0) {
            setLatestProducts(products.slice(0, 10));
        }
    }, [products]); 

    return (
        <div className='my-10'>
            <div className='text-center py-8 text-3xl font-bold'> 
                <Title text1={'LATEST'} text2={'COLLECTIONS'} />
                <p className='w-3/4 mx-auto text-xs sm:text-sm md:text-base text-gray-600 mt-2'>
                    Hello! Welcome to Ak collection. Discover our newest arrivals!
                </p>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 px-4'> 
                {
                    latestProducts.map((item, index) => (
                        <ProductItem
                            key={item.id || index} 
                            id={item.id}
                            name={item.name}
                            price={item.price}
                            image={item.image} 
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default Latestcollection;