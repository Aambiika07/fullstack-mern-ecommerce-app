import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Shopcontext } from '../context/Shopcontext'; 
import { assets } from '../assets/assets'; 

const Product = () => {
  const { productId } = useParams(); 
  const { products, currency, addToCart } = useContext(Shopcontext);

  const [productData, setProductData] = useState(null);

  const [mainImage, setMainImage] = useState('');
  const [selectedSize, setSelectedSize] = useState(null); 


  const fetchProductData = () => {
    const foundProduct = products.find(item => item.id === parseInt(productId)); 

    if (foundProduct) {
      setProductData(foundProduct);
      if (foundProduct.image && foundProduct.image.length > 0) {
        setMainImage(foundProduct.image[0]);
      }
      console.log("Found product:", foundProduct);
    } else {
      setProductData(null); 
      console.log(`Product with ID ${productId} not found.`);
    }
  };

 
  useEffect(() => {
    if (products.length > 0 && productId) {
      fetchProductData();
    }
  }, [productId, products]); 

 
  const handleAddToCart = () => {
    if (productData && selectedSize) {
      addToCart(productData.id, selectedSize);
      alert(`${productData.name} (Size: ${selectedSize}) added to cart! Check console for cart state.`); // Simple alert
    } else {
      alert('Please select a size before adding to cart.');
    }
  };

 
  if (!productData) {
    return (
      <div className='text-center py-20 text-xl text-gray-600'>
        Loading product details... or Product not found.
      </div>
    );
  }

  return (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 min-h-screen'>
      <div className='flex gap-8 lg:gap-12 flex-col lg:flex-row items-start'>

        <div className='flex flex-col-reverse sm:flex-row w-full lg:w-1/2 gap-4'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-start gap-3 p-2 bg-gray-50 rounded-lg shadow-inner'>
            {productData.image && productData.image.map((imgSrc, index) => (
              <img
                key={index}
                src={imgSrc}
                onClick={() => setMainImage(imgSrc)}
                className={`w-20 h-24 object-cover cursor-pointer rounded-md border-2 transition-all duration-200 
                            ${mainImage === imgSrc ? 'border-purple-600 shadow-md' : 'border-transparent hover:border-gray-300'}`}
                alt={`Product thumbnail ${index + 1}`}
              />
            ))}
          </div>
          <div className='flex-1 flex justify-center items-center overflow-hidden rounded-lg shadow-lg'>
            <img
              src={mainImage}
              alt={productData.name}
              className='w-full h-auto max-h-[500px] object-contain rounded-lg bg-gray-100 p-4' 
              onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/500x500/E0E0E0/333333?text=Image+Error';
              }}
            />
          </div>
        </div>

        <div className='w-full lg:w-1/2 p-4 bg-white rounded-lg shadow-md'>
          <h1 className='font-bold text-3xl md:text-4xl text-gray-800 mb-2'>{productData.name}</h1>
          
          <div className='flex items-center gap-1 mt-2 mb-4'>
            {Array.from({ length: 5 }).map((_, i) => ( 
              <img key={i} src={assets.star_icon} alt="starrating" className="w-4 h-4" />
            ))}
            <p className='ml-2 text-gray-600'>(122)</p> 
          </div>

          <p className='text-4xl font-bold text-purple-700 mb-6'>{currency} {productData.price.toFixed(2)}</p>
          
          <p className='text-gray-700 leading-relaxed mb-8'>{productData.description}</p>

          <div className='mb-8'>
            <h3 className='text-lg font-semibold text-gray-800 mb-3'>Select Size</h3>
            <div className='flex gap-3'>
              {productData.availableSizes && productData.availableSizes.map(sizeOption => (
                <button
                  key={sizeOption}
                  onClick={() => setSelectedSize(sizeOption)}
                  className={`px-5 py-3 border border-gray-300 rounded-lg text-lg font-medium cursor-pointer 
                              transition duration-200 ease-in-out 
                              ${selectedSize === sizeOption ? 'bg-purple-600 text-white shadow-lg' : 'bg-white text-gray-800 hover:bg-gray-100'}`}
                >
                  {sizeOption}
                </button>
              ))}
            </div>
            {!selectedSize && productData.availableSizes && productData.availableSizes.length > 0 && (
                <p className='text-sm text-red-500 mt-2'>Please select a size.</p>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className='w-full py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xl font-semibold rounded-lg 
                       shadow-md hover:from-purple-700 hover:to-pink-600 transition duration-300 ease-in-out
                       disabled:opacity-50 disabled:cursor-not-allowed'
            disabled={!selectedSize} 
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;