import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Laptops', 'Computers', 'Accessories', 'Software', 'Repair Services'];

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/api/products`)
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setLoading(false);
            });
    }, []);

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    if (loading) return <div className="container" style={{ textAlign: 'center', padding: '50px' }}>Loading amazing products...</div>;

    return (
        <div>
            <Hero />
            <div className="container" id="products">
                <div className="category-tabs slide-up">
                    {categories.map(cat => (
                        <div
                            key={cat}
                            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </div>
                    ))}
                </div>

                <div className="product-grid slide-up">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px' }}>
                            <h3>No products found in this category.</h3>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
