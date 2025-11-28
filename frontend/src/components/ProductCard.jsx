import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const image = (product.images && product.images[0]) || product.image || 'https://via.placeholder.com/200';
    const sellingPrice = product.sellingPrice || product.price;
    const originalPrice = product.originalPrice;

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`}>
                <img src={image} alt={product.name} className="product-image" />
                <div className="product-info">
                    <div className="product-category">{product.category}</div>
                    <h3 className="product-title">{product.name}</h3>
                    <div style={{ marginBottom: '5px' }}>
                        {'★'.repeat(product.rating || 5)}{'☆'.repeat(5 - (product.rating || 5))}
                        <span style={{ color: '#007185', marginLeft: '5px', fontSize: '0.9rem' }}>{product.rating || 5}</span>
                    </div>
                    <div className="product-price">
                        <span style={{ fontSize: '0.9rem', color: '#555', textDecoration: 'line-through', marginRight: '8px' }}>
                            {originalPrice ? `₹${originalPrice}` : ''}
                        </span>
                        ₹{sellingPrice}
                    </div>
                </div>
            </Link>
            <Link to={`/product/${product.id}`} className="btn btn-primary">View Details</Link>
        </div>
    );
};

export default ProductCard;
