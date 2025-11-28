import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showEnquiry, setShowEnquiry] = useState(false);
    const [mainImage, setMainImage] = useState('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setMainImage((data.images && data.images[0]) || data.image || 'https://via.placeholder.com/400');
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching product:', err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="container">Loading...</div>;
    if (!product) return <div className="container">Product not found</div>;

    const images = product.images && product.images.length > 0 ? product.images : [product.image || 'https://via.placeholder.com/400'];
    const sellingPrice = product.sellingPrice || product.price;

    return (
        <div className="container">
            <div className="product-detail">
                <div className="detail-image-container">
                    <img src={mainImage} alt={product.name} className="main-image" />
                    <div className="thumbnail-list">
                        {images.map((img, idx) => (
                            <img
                                key={idx}
                                src={img}
                                alt={`Thumbnail ${idx}`}
                                className={`thumbnail ${mainImage === img ? 'active' : ''}`}
                                onMouseEnter={() => setMainImage(img)}
                            />
                        ))}
                    </div>
                </div>
                <div className="detail-info">
                    <div className="product-category">{product.category}</div>
                    <h1 className="detail-title">{product.name}</h1>

                    <div style={{ marginBottom: '15px' }}>
                        {'★'.repeat(product.rating || 5)}{'☆'.repeat(5 - (product.rating || 5))}
                        <span style={{ marginLeft: '10px', color: '#007185' }}>{product.rating || 5} out of 5 stars</span>
                    </div>

                    <div className="detail-price-block">
                        <div style={{ fontSize: '0.9rem', color: '#555' }}>M.R.P.: <span style={{ textDecoration: 'line-through' }}>₹{product.originalPrice}</span></div>
                        <div className="detail-price">₹{sellingPrice}</div>
                        <div style={{ fontSize: '0.9rem', color: '#B12704' }}>Inclusive of all taxes</div>
                    </div>

                    <div className="detail-specs">
                        <h3>About this item:</h3>
                        <p style={{ whiteSpace: 'pre-line', lineHeight: '1.6' }}>{product.description}</p>
                    </div>

                    <div style={{ marginTop: '30px' }}>
                        <button className="btn btn-primary" style={{ maxWidth: '300px', fontSize: '1.1rem', padding: '12px' }} onClick={() => setShowEnquiry(true)}>Buy Now / Enquiry</button>
                        <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#555' }}>
                            🔒 Secure transaction via WhatsApp
                        </div>
                    </div>
                </div>
            </div>
            {showEnquiry && <EnquiryForm product={product} onClose={() => setShowEnquiry(false)} />}
        </div>
    );
};

export default ProductDetail;
