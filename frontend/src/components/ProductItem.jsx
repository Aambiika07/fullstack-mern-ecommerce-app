// src/components/ProductItem.jsx
import React from 'react';

const ProductItem = ({ id, image, name, price, originalPrice, stockStatus, tags, rating }) => {
    const { currency, addToCart, products } = useContext(Shopcontext);

    const discountPercentage = originalPrice && originalPrice > price
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : null;

    const handleAddToCart = (e) => {
        e.preventDefault(); 
        e.stopPropagation(); 
        const productDetails = products.find(p => p.id === id);
        let sizeToAddToCart = 'NOSIZE'; 


        if (productDetails && productDetails.availableSizes && productDetails.availableSizes.length > 0) {
            sizeToAddToCart = productDetails.availableSizes[0];
        } else if (productDetails && productDetails.type === 'Topwear') {
            sizeToAddToCart = 'M';
        }

        addToCart(id, sizeToAddToCart);
        alert(`${name} added to cart!`); 
    };

    return (
        <Link className='text-gray-700 cursor-pointer block group' to={`/product/${id}`}>
            <div className='relative overflow-hidden rounded-lg shadow-md transition-shadow duration-300 group-hover:shadow-xl bg-gray-100 flex items-center justify-center h-72 w-full'>
                {discountPercentage && (
                    <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                        {discountPercentage}%
                    </span>
                )}
                {tags && tags.map((tag, index) => (
                    <span key={index} className={`absolute top-2 right-2 text-white text-xs font-bold px-2 py-1 rounded-full z-10
                                ${tag === 'RECOMMENDED' ? 'bg-green-600' : 'bg-orange-600'}`}>
                        {tag}
                    </span>
                ))}
                
                <img
                    className='max-w-full max-h-full object-contain group-hover:scale-105 transition ease-in-out duration-300 p-2'
                    src={image && Array.isArray(image) && image.length > 0 ? image[0] : 'https://placehold.co/300x400/E0E0E0/333333?text=No+Image'}
                    alt={name}
                    onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = 'https://placehold.co/300x400/E0E0E0/333333?text=Error';
                    }}
                />
            </div>

            <div className='p-2 flex flex-col items-center text-center'>
                <p className='pt-3 pb-1 text-sm font-semibold line-clamp-2'>{name}</p>

                {stockStatus && (
                    <p className={`text-xs font-bold mb-1 ${stockStatus === 'IN STOCK' ? 'text-green-500' : 'text-red-500'}`}>
                        {stockStatus.toUpperCase()}
                    </p>
                )}

                {rating !== undefined && ( 
                    <div className='flex items-center justify-center gap-0.5 mt-1 mb-2'>
                        {Array.from({ length: 5 }).map((_, i) => ( 
                            <img
                                key={i}
                                src={assets.star_icon || 'https://placehold.co/15x15/yellow/black?text=*'}
                                alt="star rating"
                                className={`w-3 h-3 ${i < Math.floor(rating) ? 'opacity-100' : 'opacity-30'}`}
                            />
                        ))}
                    </div>
                )}

                <div className='flex items-center justify-center gap-2 mt-1'>
                    {originalPrice && originalPrice > price && ( 
                        <p className='text-sm text-gray-500 line-through'>{currency} {originalPrice.toFixed(2)}</p>
                    )}
                    <p className='text-base font-bold text-purple-700'>{currency} {price.toFixed(2)}</p>
                </div>

                <button
                    onClick={handleAddToCart}
                    className='mt-4 w-full py-2 px-4 bg-purple-600 text-white text-sm font-semibold rounded-md 
                               shadow-md hover:bg-purple-700 transition duration-300 ease-in-out
                               focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500
                               opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0'
                >
                    Add to cart
                </button>
            </div>
        </Link>
    );
};

export default ProductItem;
