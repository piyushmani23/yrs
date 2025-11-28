import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>YRS Computers</h3>
                    <p>Your one-stop shop for laptops, computers, and expert repair services.</p>
                </div>
                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul className="footer-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/admin">Admin Login</a></li>
                        <li><a href="#products">Products</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <p>Email: info@yrscomputers.com</p>
                    <p>Phone: +91 98765 43210</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 YRS Computers. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
