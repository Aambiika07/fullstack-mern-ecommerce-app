
import { createContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";

export const ShopContext = createContext(null);

const getDefaultProducts = () => [
    {
        id: 1, 
        name: 'Beautiful Black Heels (Short Dress Style)',
        image: [
            assets.img7 || 'https://placehold.co/300x400/FF5733/FFFFFF?text=Heels+1A',
            assets.img2 || 'https://placehold.co/300x400/FF5733/FFFFFF?text=Heels+1B', 
            assets.img11 || 'https://placehold.co/300x400/FF5733/FFFFFF?text=Heels+1C' 
        ],
        price: 4500,
        originalPrice: 5800, 
        type: 'Heels',
        category: 'Women',
        description: "Elegant black heels, perfect for a short dress. Combines modern design with comfortable wear.",
        availableSizes: ['36', '37', '38'],
        stockStatus: 'IN STOCK', 
        tags: ['RECOMMENDED'], 
        rating: 4.5
    },
      {
        id: 40, 
        name: 'Comfortable Branded Heels',
        image: [
            assets.img40 || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+40A',
            assets.img40b || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+40B',
            assets.img40c || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+40c',
            assets.img40d || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+40d',
        ],
        price: 8500,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Fit branded heels, combining style and exceptional comfort for extended wear.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.7
    },

     {
        id: 2, 
        name: 'Classic High Heels',
        image: [
            assets.img9 || 'https://placehold.co/300x400/33FF57/000000?text=Heels+2A',
        ],
        price: 8000,
        originalPrice: 8000,
        type: 'Heels',
        category: 'Women',
        description: "Timeless high heels designed for elegance and style. A must-have for any wardrobe.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.2
    },

    {
        id: 41, 
        name: 'Classic High Heels',
        image: [
            assets.img41 || 'https://placehold.co/300x400/33FF57/000000?text=Heels+41A',
            assets.img41b || 'https://placehold.co/300x400/33FF57/000000?text=Heels+41B',

        ],
        price: 9000,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Timeless high heels designed for elegance and style. A must-have for any wardrobe.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.2
    },
        
     {
        id: 42, 
        name: 'Classic High Heels',
        image: [
            assets.img42 || 'https://placehold.co/300x400/33FF57/000000?text=Heels+42A',
            assets.img42b || 'https://placehold.co/300x400/33FF57/000000?text=Heels+42B',
            assets.img42c || 'https://placehold.co/300x400/33FF57/000000?text=Heels+42C',
            assets.img42d || 'https://placehold.co/300x400/33FF57/000000?text=Heels+42D',
            assets.img42e || 'https://placehold.co/300x400/33FF57/000000?text=Heels+42E',

        ],
        price: 10000,
        originalPrice: 10000,
        type: 'Boots',
        category: 'Women',
        description: "Timeless high heels designed for elegance and style. A must-have for any wardrobe.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.2
    },

    {
        id: 3, 
        name: 'Beautiful Stiletto Heels',
        image: [
            assets.img3 || 'https://placehold.co/300x400/5733FF/FFFFFF?text=Heels+3A',
            assets.img1 || 'https://placehold.co/300x400/5733FF/FFFFFF?text=Heels+3B'
        ],
        price: 7000,
        originalPrice: 8500,
        type: 'Heels',
        category: 'Women',
        description: "Stunning stiletto heels that combine beauty and comfort for your special moments.",
        availableSizes: ['36', '37', '38'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.8
    },
    {
        id: 4, 
        name: 'Trendy Ankle Boots',
        image: [
            assets.img2 || 'https://placehold.co/300x400/FF33A1/000000?text=Boots+4A',
            ],
        price: 4330,
        originalPrice: 5200,
        type: 'Boots',
        category: 'Women',
        description: "Stylish and comfortable ankle boots, ideal for all-day wear. Made with durable material for long-lasting use.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.0
    },
    {
        id: 5, 
        name: 'Comfortable Branded Heels',
        image: [
            assets.img5 || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+5A',
            assets.img5b || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+5B',
            assets.img5c || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+5C',
            assets.img5d || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+5d',
        ],
        price: 7500,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Fit branded heels, combining style and exceptional comfort for extended wear.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.7
    },
    {
        id: 6, 
        name: 'Cute Everyday Heels',
        image: [assets.img28 || 'https://placehold.co/300x400/FFB833/000000?text=Heels+6A'],
        price: 9550,
        originalPrice: 100,
        type: 'Heels',
        category: 'Women',
        description: "Adorable and comfortable heels for daily wear, perfect for adding a touch of charm.",
        availableSizes: ['36', '37', '38'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.1
    },
    {
        id: 7, 
        name: 'Striking Eye-Catching Heels',
        image: [assets.img6 || 'https://placehold.co/300x400/33FFB8/000000?text=Heels+7A'],
        price: 1220,
        originalPrice: 1500,
        type: 'Heels',
        category: 'Women',
        description: "Unique design heels that capture attention with every step you take.",
        availableSizes: ['38', '39'],
        stockStatus: 'IN STOCK',
        tags: ['RECOMMENDED'],
        rating: 3.9
    },
    {
        id: 8, 
        name: 'Oh! Such a Beautiful Heel',
        image: [assets.img27 || 'https://placehold.co/300x400/B833FF/FFFFFF?text=Heels+8A'],
        price: 6669,
        originalPrice: 7900,
        type: 'Heels',
        category: 'Women',
        description: "Exquisitely designed heels that are truly a work of art, enhancing any outfit.",
        availableSizes: ['37', '38', '39'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.9
    },
    {
        id: 9, 
        name: 'OMG beautiful heels',
        image: [assets.img25 || 'https://placehold.co/300x400/FF3333/FFFFFF?text=Boots+9A'],
        price: 5555,
        originalPrice: 6500,
        type: 'Heels',
        category: 'Women',
        description: "Stunning beautiful heels that make a statement. Comfortable and stylish for all occasions.",
        availableSizes: ['38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['RECOMMENDED'],
        rating: 4.6
    },
    {
        id: 10, 
        name: 'Elegant High Boots',
        image: [assets.img19 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+10A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Boots',
        category: 'Women',
        description: "Classic high Boot design, versatile for both casual and formal wear.",
        availableSizes: ['36', '37', '38'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.3
    },
    {
        id: 11, 
        name: 'Sophisticated Heels',
        image: [assets.img20 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+11A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Sophisticated design Heels, perfect for a refined look and comfortable wear.",
        availableSizes: ['37', '38', '39'],
        stockStatus: 'OUT OF STOCK',
        tags: [],
        rating: 4.4
    },
    {
        id: 12, 
        name: 'Modern Heels',
        image: [assets.img11 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+12A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Contemporary heels with a sleek design, ideal for modern fashion.",
        availableSizes: ['36', '37', '38'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.2
    },
    {
        id: 13, 
        name: 'Casual Heels',
        image: [assets.img12 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+13A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Comfortable and casual heels, great for everyday style and ease.",
        availableSizes: ['37', '38', '39'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.0
    },
      {
        id: 43, 
        name: 'Classic High Heels',
        image: [
            assets.img44 || 'https://placehold.co/300x400/33FF57/000000?text=Heels+44A',
            assets.img44b || 'https://placehold.co/300x400/33FF57/000000?text=Heels+44B',
            assets.img43 || 'https://placehold.co/300x400/33FF57/000000?text=Heels+43A',
            assets.img43b || 'https://placehold.co/300x400/33FF57/000000?text=Heels+43B',
        ],
        price: 10000,
        originalPrice: 10000,
        type: 'Boots',
        category: 'Women',
        description: "Timeless high heels designed for elegance and style. A must-have for any wardrobe.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.2
    },
    {
        id: 14, 
        name: 'Fashion Heels',
        image: [assets.img13 || 'https://placehold.co/300x400/33B8FF/000000?text=Boots+14A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Stylish fashion boots that complete your trendy look. Durable and chic.",
        availableSizes: ['38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.5
    },
    {
        id: 15, 
        name: 'Classic Heels',
        image: [assets.img14 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+15A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Another pair of classic heels, offering timeless elegance and comfort.",
        availableSizes: ['36', '37', '38'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.3
    },
    {
        id: 16, 
        name: 'Elegant Party Boots',
        image: [assets.img15 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+16A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Boots',
        category: 'Women',
        description: "Boots designed for parties and special events, adding sparkle to your stride.",
        availableSizes: ['37', '38', '39'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.6
    },
    {
        id: 17, 
        name: 'Comfort Boots',
        image: [assets.img16 || 'https://placehold.co/300x400/33B8FF/000000?text=Boots+17A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Boots',
        category: 'Women',
        description: "Comfortable boots designed for long walks and daily wear, offering great support.",
        availableSizes: ['38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['RECOMMENDED'],
        rating: 4.1
    },

    
    {
        id: 18, 
        name: 'Sleek Boots',
        image: [assets.img17 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+18A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Boots',
        category: 'Women',
        description: "Sleek and modern Boots that provide a polished look for any occasion.",
        availableSizes: ['36', '37', '38'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.4
    },
    {
        id: 19, 
        name: 'Stunning Heels',
        image: [assets.img18 || 'https://placehold.co/300x400/33B8FF/000000?text=Heels+19A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Stunning heels with intricate details, perfect for making a grand entrance.",
        availableSizes: ['37', '38', '39'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.7
    },
    {
        id: 20, 
        name: 'Rugged Heels',
        image: [assets.img29 || 'https://placehold.co/300x400/33B8FF/000000?text=Boots+20A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Rugged and durable Heels for adventurous spirits, offering strong grip and protection.",
        availableSizes: ['38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.2
    },


 {
        id: 21, 
        name: 'Rugged Heels',
        image: [assets.img22 || 'https://placehold.co/300x400/33B8FF/000000?text=Boots+21A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Rugged and durable Heels for adventurous spirits, offering strong grip and protection.",
        availableSizes: ['38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.2
    },


 {
        id: 22, 
        name: 'Rugged Boots',
        image: [assets.img23 || 'https://placehold.co/300x400/33B8FF/000000?text=Boots+22A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Boots',
        category: 'Women',
        description: "Rugged and durable boots for adventurous spirits, offering strong grip and protection.",
        availableSizes: ['38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.2
    },


 {
        id: 23, 
        name: 'Stylisgh heels',
        image: [assets.img27 || 'https://placehold.co/300x400/33B8FF/000000?text=Boots+23A'],
        price: 1880,
        originalPrice: 2200,
        type: 'Heels',
        category: 'Women',
        description: "Rugged and durable Heels for adventurous spirits, offering strong grip and protection.",
        availableSizes: ['38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.2
    },

   {
        id: 35, 
        name: 'Comfortable Branded Heels',
        image: [
            assets.img35 || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+35A',
            assets.img35b || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+35B',
            assets.img35c || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+35C',
        ],
        price: 7500,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Fit branded heels, combining style and exceptional comfort for extended wear.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.7
    },

    {
        id: 36, 
        name: 'Comfortable Branded Heels',
        image: [
            assets.img36 || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+36A',
            assets.img36b || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+36B',
        ],
        price: 7500,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Fit branded heels, combining style and exceptional comfort for extended wear.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.7
    },

    {
        id: 37, 
        name: 'Comfortable Branded Heels',
        image: [
            assets.img37 || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+37A',
            assets.img37b || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+37B',
        ],
        price: 7500,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Fit branded heels, combining style and exceptional comfort for extended wear.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.7
    },
    {
        id: 38, 
        name: 'Comfortable Branded Heels',
        image: [
            assets.img38 || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+38A',
            assets.img38b || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+38B',
            assets.img38c || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+38c',
            assets.img38d || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+38d',
        ],
        price: 8500,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Fit branded heels, combining style and exceptional comfort for extended wear.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.7
    },
      {
        id: 39, 
        name: 'Comfortable Branded Heels',
        image: [
            assets.img39 || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+39A',
            assets.img39b || 'https://placehold.co/300x400/FF33A1/000000?text=Heels+39B',
        ],
        price: 8500,
        originalPrice: 9000,
        type: 'Heels',
        category: 'Women',
        description: "Fit branded heels, combining style and exceptional comfort for extended wear.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: ['ORGANIC'],
        rating: 4.7
    },
     {
        id: 45, 
        name: 'Classic High Heels',
        image: [
            assets.img45 || 'https://placehold.co/300x400/33FF57/000000?text=Heels+45A',
            assets.img45b || 'https://placehold.co/300x400/33FF57/000000?text=Heels+45B',
        ],
        price: 10000,
        originalPrice: 10000,
        type: 'Boots',
        category: 'Women',
        description: "Timeless high heels designed for elegance and style. A must-have for any wardrobe.",
        availableSizes: ['37', '38', '39', '40'],
        stockStatus: 'IN STOCK',
        tags: [],
        rating: 4.2
    },
    
    ];

const ShopContextProvider = (props) => {
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({ categories: [], types: [] });
    const [cartItems, setCartItems] = useState({});
    const currency = 'Rs.';
    const delivery_fee = 0;

    useEffect(() => {
        setProducts(getDefaultProducts());
    }, []);

    const addToCart = (productId, selectedSize, quantity = 1) => {
        setCartItems(prev => {
            const itemKey = `${productId}-${selectedSize}`;
            const newCart = { ...prev };
            newCart[itemKey] = (newCart[itemKey] || 0) + quantity;
            console.log(`Added product ${productId}, size ${selectedSize} to cart. New quantity: ${newCart[itemKey]}`);
            return newCart;
        });
    };

    const removeFromCart = (productId, selectedSize) => {
        setCartItems(prev => {
            const itemKey = `${productId}-${selectedSize}`;
            const newCart = { ...prev };
            if (newCart[itemKey] > 0) {
                newCart[itemKey] -= 1;
                if (newCart[itemKey] === 0) {
                    delete newCart[itemKey];
                }
            }
            console.log(`Removed product ${productId}, size ${selectedSize} from cart.`);
            return newCart;
        });
    };

    const getFilteredProducts = () => {
        if (!products.length) return [];
        return products.filter(product => {
            const matchesCategory = filters.categories.length === 0 || filters.categories.includes(product.category);
            const matchesType = filters.types.length === 0 || filters.types.includes(product.type);
            return matchesCategory && matchesType;
        });
    };

    const updateFilters = (filterType, value, isChecked) => {
        setFilters(prevFilters => {
            const newFilterArray = isChecked
                ? [...prevFilters[filterType], value]
                : prevFilters[filterType].filter(item => item !== value);
            return { ...prevFilters, [filterType]: newFilterArray };
        });
    };

    const contextValue = {
        products,
        currency,
        delivery_fee,
        filters,
        updateFilters,
        getFilteredProducts,
        cartItems,
        addToCart,
        removeFromCart
    };

    return (
        <Shopcontext.Provider value={contextValue}>
            {props.children}
        </Shopcontext.Provider>
    );
};


export default ShopContextProvider;