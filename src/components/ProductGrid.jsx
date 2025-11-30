import React, { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import './ProductGrid.css';

const products = [
  {
    id: 1,
    name: 'Oversized Round Neck T-Shirt',
    price: '₹999',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Regular Fit Sweatpants',
    price: '₹1,999',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Relaxed Fit Trousers',
    price: '₹1,499',
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }
];

const ProductGrid = ({ title, id }) => {
  const [activeTab, setActiveTab] = useState('Men');

  return (
    <section id={id} className="section product-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">Browse the huge variety of our products</p>

          <div className="product-tabs">
            <button
              className={`tab-btn ${activeTab === 'Men' ? 'active' : ''}`}
              onClick={() => setActiveTab('Men')}
            >
              Men
            </button>
            <span className="tab-divider">|</span>
            <button
              className={`tab-btn ${activeTab === 'Women' ? 'active' : ''}`}
              onClick={() => setActiveTab('Women')}
            >
              Women
            </button>
          </div>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button className="add-to-cart-btn">
                  <ShoppingBag size={20} /> Add to Cart
                </button>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
