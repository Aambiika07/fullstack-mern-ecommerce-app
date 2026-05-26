
import React, { useContext, useEffect, useState } from 'react';

const Collection = () => {
    const { products, filters, updateFilters, getFilteredProducts } = useContext(Shopcontext);

    console.log("Collection Component Render/Update:");
    console.log("  Products from context:", products); 
    console.log("  Current filters:", filters);

    const [availableCategories, setAvailableCategories] = useState([]);
    const [availableTypes, setAvailableTypes] = useState([]);

    useEffect(() => {
        if (products.length > 0) {
            const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
            const types = [...new Set(products.map(p => p.type).filter(Boolean))];
            setAvailableCategories(categories.sort()); 
            setAvailableTypes(types.sort());
            console.log("  Available Categories (derived):", categories.sort());
            console.log("  Available Types (derived):", types.sort());
        } else {
            console.log("  Products array is empty in Collection.jsx useEffect. This might be the problem!");
        }
    }, [products]); 

    const handleFilterChange = (filterType, value) => {
        const isChecked = filters[filterType].includes(value);
        updateFilters(filterType, value, !isChecked); 
        console.log(`  Filter changed: ${filterType}, Value: ${value}, New Checked State: ${!isChecked}`);
    };

    const filteredProducts = getFilteredProducts();
    console.log("  Filtered Products (after applying filters):", filteredProducts);

    return (
        <div className='flex flex-col lg:flex-row gap-8 py-8'>
            <aside className='w-full lg:w-1/4 p-6 bg-white rounded-lg shadow-md'>
                <h2 className='text-2xl font-bold text-gray-800 mb-6'>FILTERS</h2>
                

                <div>
                    <h3 className='text-lg font-semibold text-gray-700 mb-3'>TYPE</h3>
                    {availableTypes.length > 0 ? (
                        availableTypes.map(type => (
                            <label key={type} className='flex items-center mb-2 cursor-pointer'>
                                <input
                                    type='checkbox'
                                    className='form-checkbox h-5 w-5 text-purple-600 rounded focus:ring-purple-500 transition duration-150 ease-in-out'
                                    checked={filters.types.includes(type)}
                                    onChange={() => handleFilterChange('types', type)}
                                />
                                <span className='ml-3 text-gray-600'>{type}</span>
                            </label>
                        ))
                    ) : (
                        <p className='text-sm text-gray-500'>No types available. Check your ShopcontextProvider for product 'type' data.</p>
                    )}
                </div>
            </aside>

            <main className='w-full lg:w-3/4'>
                <div className='text-center py-4'>
                    <Title text1={'ALL'} text2={'COLLECTIONS'} />
                    <p className='w-3/4 mx-auto text-xs sm:text-sm md:text-base text-gray-600 mt-2'>
                        Browse our entire collection. Use the filters to find exactly what you're looking for!
                    </p>
                </div>

                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-8 px-4'>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((item) => (
                            <ProductItem
                                key={item.id}
                                id={item.id}
                                name={item.name}
                                price={item.price}
                                image={item.image}
                            />
                        ))
                    ) : (
                        <p className='col-span-full text-center text-gray-500 text-lg py-10'>No products found matching your filters.</p>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Collection;

