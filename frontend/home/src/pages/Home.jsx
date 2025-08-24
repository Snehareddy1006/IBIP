import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WallDecor from '../assets/imgg6.jpg';
import TextilesFurnishings from '../assets/imgg4.jpg';
import Greenery from '../assets/imgg8.jpg';
import DecorativeAccents from '../assets/imgg10.jpeg';
import Mirror from '../assets/imgg11.jpg';
import StorageDecor from '../assets/imgg12.jpg';
import Dining from '../assets/imgg13.jpg';
import './Home.css';

const Home = () => {
  const [showUserOptions, setShowUserOptions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const navigate = useNavigate();

  const featured = [
    { name: 'Wall Decor', description: 'Style up empty walls', image: WallDecor },
    { name: 'Soft Furnishings', description: 'Comfort meets stylish texture', image: TextilesFurnishings },
    { name: 'Greenery', description: 'Nature indoors effortlessly', image: Greenery },
    { name: 'Decor Accents', description: 'Define your personality', image: DecorativeAccents },
    { name: 'Mirrors & Frames', description: 'Reflective beauty', image: Mirror },
    { name: 'Storage Decor', description: 'Organize with beauty', image: StorageDecor },
    { name: 'Dining Decor', description: 'Enhance elegance', image: Dining },
  ];

  const handleImageClick = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % featured.length);
  };

  const prevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % featured.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <h2 className="home-title">Welcome to Evo Home Decor</h2>
      <p className="home-subtitle">Make your home beautiful</p>

      <div className="home-buttons">
        {!showUserOptions ? (
          <>
            <button onClick={() => setShowUserOptions(true)}>User</button>
            <button onClick={() => navigate('/admin-login')}>Admin</button>
          </>
        ) : (
          <>
            <button onClick={() => navigate('/signup')}>Signup</button>
            <button onClick={() => navigate('/login')}>Login</button>
          </>
        )}
      </div>

      <div className="slider-wrapper">
        <button className="slide-btn left" onClick={prevSlide}>&#10094;</button>
        <div className="slide-image">
          <img src={featured[slideIndex].image} alt="Slide" />
          <div className="slide-caption">{featured[slideIndex].name}</div>
        </div>
        <button className="slide-btn right" onClick={nextSlide}>&#10095;</button>
      </div>

      <h3 className="featured-title">Home Decor Accessories</h3>
      <div className="featured-products-grid">
        {featured.map((cat, index) => (
          <div
            className={`product-card ${activeIndex === index ? 'active' : activeIndex !== null ? 'inactive' : ''}`}
            key={index}
            onClick={() => handleImageClick(index)}
          >
            <img src={cat.image} alt={cat.name} className="product-image" />
            <h4>{cat.name}</h4>
            <p>{cat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
