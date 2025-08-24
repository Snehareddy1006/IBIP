import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Products.css';
import { useCart } from '../context/CartContext';

import m1 from '../assets/m1.jpg';
import vcs1 from '../assets/vcs1.jpg';
import m2 from '../assets/m2.webp';
import t1 from '../assets/t1.png';
import ss1 from '../assets/ss1.webp';
import fm1 from '../assets/fm1.jpg';
import m3 from '../assets/m3.jpeg';
import em1 from '../assets/em1.avif';
import hs1 from '../assets/hs2.jpg';
import em2 from '../assets/em2.jpg';

const Products = () => {
  const [adminProducts, setAdminProducts] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const predefinedProducts = useMemo(() => [
    { _id: 'pre1', name: 'Abstract Wall Art', price: 799, description: 'Artistic flair for walls', image: m1 },
    { _id: 'pre2', name: 'Indoor Hanging Planter', price: 1199, description: 'Bring nature indoors beautifully', image: vcs1 },
    { _id: 'pre3', name: 'Wooden Corner Shelves', price: 899, description: 'Stylish, compact, rustic storage', image: m2 },
    { _id: 'pre4', name: 'Dining Table Centerpiece', price: 1299, description: 'Natural charm for tables', image: t1 },
    { _id: 'pre5', name: 'Cage Lantern Light', price: 699, description: 'Vintage, glowing ambiance', image: ss1 },
    { _id: 'pre6', name: 'Carved Full-Length Mirror', price: 3499, description: 'Elegant reflection with style', image: fm1 },
    { _id: 'pre7', name: 'Royal Living Room Decor', price: 8999, description: 'Luxurious setup for guests', image: m3 },
    { _id: 'pre8', name: 'Crystal Chandelier Light', price: 4999, description: 'Grand centerpiece for hallways', image: em1 },
    { _id: 'pre9', name: 'Wooden Display Bookshelf', price: 2999, description: 'Organize beautifully', image: hs1 },
    { _id: 'pre10', name: 'Outdoor Candlelight Decor', price: 1899, description: 'Cozy vibes for evenings', image: em2 }
  ], []);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((res) => {
        const processed = res.data.map((product) => {
          let imagePath = '/images/fallback.png';
          if (product.image) {
            if (product.image.startsWith('http')) {
              imagePath = product.image;
            } else if (product.image.startsWith('/uploads')) {
              imagePath = `http://localhost:5000${product.image}`;
            } else {
              const filename = product.image.split(/[/\\]/).pop();
              imagePath = `http://localhost:5000/uploads/${filename}`;
            }
          }
          return { ...product, image: imagePath };
        });

        setAdminProducts(processed);

        // ✅ Save all products for BuyNow form
        localStorage.setItem('allProducts', JSON.stringify([...predefinedProducts, ...processed]));
      })
      .catch((err) => {
        console.error('Product fetch error:', err);
        setAdminProducts([]);
      });
  }, [predefinedProducts]);

  const allProducts = useMemo(() => [...predefinedProducts, ...adminProducts], [predefinedProducts, adminProducts]);

  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const username = localStorage.getItem('username') || 'User';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/');
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    alert('✅ Added to cart');
  };

  return (
    <div className="products-container">
      <nav className="navbar">
        <div className="logo">Home Accessories</div>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="nav-buttons">
          <span>Hello, Sneha</span>
          <button onClick={() => navigate('/')}>Home</button>
          <button onClick={() => navigate('/cart')}>Cart</button>
          <button onClick={() => navigate('/orders')}>Orders</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card fade-in" key={product._id}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                width={200}
                height={200}
                style={{ objectFit: 'cover' }}
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/fallback.png';
                }}
              />
              <h4>{product.name}</h4>
              <p>₹{product.price}</p>
              <p>{product.description}</p>
              <div className="product-actions">
                <button className="add-to-cart" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
                <button className="buy-now" onClick={() => navigate(`/buy/${product._id}`)}>
                  Buy Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Products;
