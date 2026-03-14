import React from 'react';
import ProductList from './ProductList';
import '../styles/HomePage.css';

function HomePage({ products, searchTerm }) {
  // Filter products based on searchTerm
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page">
      {searchTerm && (
        <div className="search-results-info">
          <p className="search-results-count">
            Found <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''} matching "{searchTerm}"
          </p>
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="no-results">
          <p className="no-results-emoji">🔍</p>
          <p className="no-results-text">No products found</p>
          {searchTerm && (
            <p className="no-results-hint">Try a different search term</p>
          )}
        </div>
      ) : (
        <ProductList 
          products={filteredProducts}
        />
      )}
    </div>
  );
}

export default HomePage;
