import React from 'react';
import './Categories.css';

const categories = [
  {
    name: 'TOPWEAR',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '#topwear'
  },
  {
    name: 'BOTTOMWEAR',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '#bottomwear'
  },
  {
    name: 'OUTERWEAR',
    image: 'https://images.unsplash.com/photo-1559551409-dadc959f76b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    link: '#outerwear'
  }
];

const Categories = () => {
  return (
    <section id="collections" className="section categories-section">
      <div className="container">
        <div className="categories-grid">
          {categories.map((cat, index) => (
            <div className="category-item" key={index}>
              <a href={cat.link} className="category-link">
                <div className="category-image-wrapper">
                  <img src={cat.image} alt={cat.name} className="category-image" />
                </div>
                <h3 className="category-label">{cat.name}</h3>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
