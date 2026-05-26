import React, { useContext, useEffect, useState } from 'react';
import { Shopcontext } from '../context/Shopcontext';
import { Link } from 'react-router-dom'; 

const Cart = () => {
    const { products, cartItems, addToCart, removeFromCart, currency, delivery_fee } = useContext(Shopcontext);

    const [detailedCartItems, setDetailedCartItems] = useState([]);

  
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const itemKey in cartItems) {
            const [productId, selectedSize] = itemKey.split('-');
            const product = products.find(p => p.id === parseInt(productId));

            if (product) {
                totalAmount += product.price * cartItems[itemKey];
            }
        }
        return totalAmount;
    };

    useEffect(() => {
        const newDetailedItems = [];
        for (const itemKey in cartItems) {
            const [productId, selectedSize] = itemKey.split('-');
            const product = products.find(p => p.id === parseInt(productId));

            if (product && cartItems[itemKey] > 0) {
                newDetailedItems.push({
                    product,
                    selectedSize,
                    quantity: cartItems[itemKey]
                });
            }
        }
        setDetailedCartItems(newDetailedItems);
    }, [cartItems, products]); 

    const subtotal = getTotalCartAmount();
    const total = subtotal > 100 ? subtotal + delivery_fee : 100; 

    return (
        <div className='container mx-auto px-4 py-8 min-h-screen'>
            <h1 className='text-4xl font-bold text-center text-gray-800 mb-10'>Your Shopping Cart</h1>

            {detailedCartItems.length === 0 ? (
                <div className='text-center py-20 bg-white rounded-lg shadow-md'>
                    <p className='text-xl text-gray-600 mb-6'>Your cart is empty!</p>
                    <Link to='/Collection' className='inline-block px-8 py-3 bg-purple-600 text-white font-semibold rounded-full shadow-md hover:bg-purple-700 transition duration-300'>
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className='flex flex-col lg:flex-row gap-8'>
                    {/* Cart Items List */}
                    <div className='flex-1 bg-white rounded-lg shadow-md p-6'>
                        <div className='hidden sm:grid grid-cols-[1.5fr_1fr_0.5fr_0.5fr_0.5fr_0.5fr] gap-4 py-4 border-b border-gray-200 font-semibold text-gray-700'>
                            <span>Products</span>
                            <span>Title</span>
                            <span>Price</span>
                            <span>Size</span>
                            <span>Quantity</span>
                            <span>Total</span>
                            <span>Remove</span>
                        </div>
                        {detailedCartItems.map((item, index) => (
                            <div key={index} className='grid grid-cols-1 sm:grid-cols-[1.5fr_1fr_0.5fr_0.5fr_0.5fr_0.5fr] items-center gap-4 py-4 border-b border-gray-100 last:border-b-0'>
                                {/* Product Image */}
                                <div className='flex items-center gap-4 sm:col-span-1'>
                                    <img
                                        src={item.product.image && item.product.image.length > 0 ? item.product.image[0] : 'https://placehold.co/100x100/E0E0E0/333333?text=Product'}
                                        alt={item.product.name}
                                        className='w-20 h-20 object-cover rounded-lg'
                                    />
                                    <span className='font-semibold sm:hidden'>{item.product.name}</span> {/* Show title on small screens */}
                                </div>
                                {/* Product Title */}
                                <span className='hidden sm:block text-gray-800'>{item.product.name}</span>
                                {/* Price */}
                                <span className='text-gray-700 font-medium'>{currency} {item.product.price.toFixed(2)}</span>
                                {/* Size */}
                                <span className='text-gray-600'>{item.selectedSize}</span>
                                {/* Quantity Controls */}
                                <div className='flex items-center border border-gray-300 rounded-md overflow-hidden'>
                                    <button
                                        onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                                        className='px-3 py-1 bg-gray-200 hover:bg-gray-300 transition'
                                    >
                                        -
                                    </button>
                                    <span className='px-3 py-1 bg-white text-gray-800'>{item.quantity}</span>
                                    <button
                                        onClick={() => addToCart(item.product.id, item.selectedSize)}
                                        className='px-3 py-1 bg-gray-200 hover:bg-gray-300 transition'
                                    >
                                        +
                                    </button>
                                </div>
                                {/* Item Total */}
                                <span className='text-purple-700 font-bold'>{currency} {(item.product.price * item.quantity).toFixed(2)}</span>
                                {/* Remove Item Button */}
                                <button
                                    onClick={() => {
                                        // To remove all of this specific item from cart, set quantity to 0
                                        removeFromCart(item.product.id, item.selectedSize, item.quantity); // Pass quantity to remove all
                                        // Note: The removeFromCart function in Shopcontext only removes one at a time.
                                        // For full removal, you'd need a separate function like 'removeItemCompletely' in context.
                                        // For now, if you want to remove all, you'd call removeFromCart multiple times or adjust context function.
                                        // As per current context, let's just make it remove one, and user can click multiple times.
                                        // Or, if this 'remove' button is meant for *all* of this specific item:
                                        // Loop and call removeFromCart 'item.quantity' times or create a new ctx function
                                        // For simplicity, let's modify removeFromCart to accept a 'removeAll' flag or quantity
                                        // For now, let's simulate removing all by repeatedly calling removeFromCart until 0
                                        let currentQty = cartItems[itemKey];
                                        while (currentQty > 0) {
                                            removeFromCart(item.product.id, item.selectedSize);
                                            currentQty--;
                                        }
                                    }}
                                    className='text-red-500 hover:text-red-700 transition'
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Cart Summary */}
                    <div className='w-full lg:w-1/3 bg-white rounded-lg shadow-md p-6'>
                        <h2 className='text-2xl font-bold text-gray-800 mb-6'>Cart Totals</h2>
                        <div className='flex justify-between items-center mb-3 pb-3 border-b border-gray-200'>
                            <span className='text-gray-700'>Subtotal</span>
                            <span className='font-semibold'>{currency} {subtotal.toFixed(2)}</span>
                        </div>
                        <div className='flex justify-between items-center mb-3 pb-3 border-b border-gray-200'>
                            <span className='text-gray-700'>Delivery Fee</span>
                            <span className='font-semibold'>{currency} {delivery_fee.toFixed(2)}</span>
                        </div>
                        <div className='flex justify-between items-center text-xl font-bold text-purple-700 mt-4'>
                            <span>Total</span>
                            <span>{currency} {total.toFixed(2)}</span>
                        </div>
                        <Link to='/Place-Order' className='block w-full text-center mt-8 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xl font-semibold rounded-lg shadow-md hover:from-purple-700 hover:to-pink-600 transition duration-300 ease-in-out'>
                            PROCEED TO CHECKOUT
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
