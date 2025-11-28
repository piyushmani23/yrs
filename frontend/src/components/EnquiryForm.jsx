import React, { useState } from 'react';

const EnquiryForm = ({ product, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: product ? `I am interested in buying the ${product.name} priced at ₹${product.sellingPrice || product.price}. Please provide more details.` : ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            productId: product ? product.id : null,
            productName: product ? product.name : 'General Enquiry'
        };

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/enquiries`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            const data = await response.json();
            if (data.success) {
                window.open(data.whatsappUrl, '_blank');
                onClose();
            }
        } catch (error) {
            console.error('Error sending enquiry:', error);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{ maxWidth: '500px', width: '90%' }}>
                <span className="close-btn" onClick={onClose}>&times;</span>
                <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '1.5rem' }}>Buy / Enquiry</h2>

                {product && (
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
                        <img
                            src={(product.images && product.images[0]) || product.image || 'https://via.placeholder.com/100'}
                            alt={product.name}
                            style={{ width: '80px', height: '80px', objectFit: 'contain', border: '1px solid #ddd', borderRadius: '4px' }}
                        />
                        <div>
                            <div style={{ fontWeight: '600', marginBottom: '5px' }}>{product.name}</div>
                            <div style={{ color: '#B12704', fontWeight: 'bold' }}>₹{product.sellingPrice || product.price}</div>
                            <div style={{ fontSize: '0.8rem', color: '#555' }}>{product.category}</div>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="admin-form" style={{ gap: '15px' }}>
                    <div className="form-group">
                        <label className="form-label">Your Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Enter your full name"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="Enter your mobile number"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Message (Optional)</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className="form-input"
                            rows="3"
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>
                        Proceed to WhatsApp
                    </button>
                    <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#777', marginTop: '10px' }}>
                        You will be redirected to WhatsApp to complete your order.
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EnquiryForm;
