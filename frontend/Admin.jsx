import React from 'react';
import './AdminPanel.css'; 
const Admin= () => {
  const products = [
    {
      id: 1,
      name: 'Branded Shoe',
      category: 'Kids',
      price: '$38',
      image: 'path-to-image1.jpg' 
    },
    {
      id: 2,
      name: 'Men Round Neck Pure Cotton T-shirt',
      category: 'Men',
      price: '$64',
      image: 'path-to-image2.jpg'
    },
    {
      id: 3,
      name: 'Boy Round Neck Pure Cotton T-shirt',
      category: 'Kids',
      price: '$60',
      image: 'path-to-image3.jpg'
    },
    {
      id: 4,
      name: 'Woman Zip-Front Relaxed Fit Jacket',
      category: 'Women',
      price: '$74',
      image: 'path-to-image4.jpg'
    },
    {
      id: 5,
      name: 'Men Tapered Fit Flat-Front Trousers',
      category: 'Men',
      price: '$58',
      image: 'path-to-image5.jpg'
    },
    {
      id: 6,
      name: 'Girls Round Neck Cotton Top',
      category: 'Kids',
      price: '$56',
      image: 'path-to-image6.jpg'
    },
    {
      id: 7,
      name: 'Woman Zip-Front Relaxed Fit Jacket',
      category: 'Women',
      price: '$68',
      image: 'path-to-image7.jpg'
    },
    {
      id: 8,
      name: 'Kid Tapered Slim Fit Trouser',
      category: 'Kids',
      price: '$40',
      image: 'path-to-image8.jpg'
    }
  ];

  const handleDelete = (productId) => {
    console.log(`Deleting product with ID: ${productId}`);
  };

  return (
    <div className="admin-panel">
      <h1>Add Items</h1>
      
      <div className="section">
        <h2>List Items</h2>
        <ul className="item-list">
          <li>Orders</li>
        </ul>
      </div>

      <hr className="divider" />

      <div className="section">
        <h3>All Products List</h3>
        <table className="products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="product-image"
                  />
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{product.price}</td>
                <td>
                  <button 
                    onClick={() => handleDelete(product.id)}
                    className="delete-btn"
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;