import React from 'react';

const Hero = () => {
    return (
        <div className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="animate-slide-up" style={{ animationDelay: '0.1s' }}>Premium Tech for Your Needs</h1>
                <p className="animate-slide-up" style={{ animationDelay: '0.3s' }}>Explore our wide range of laptops, computers, and accessories. Expert repair services available.</p>
                <a href="#products" className="hero-btn animate-slide-up" style={{ animationDelay: '0.5s' }}>Shop Now</a>
            </div>
        </div>
    );
};

export default Hero;
