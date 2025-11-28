import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <span style={{ color: '#febd69' }}>⚡</span> YRS Computers
            </Link>
            <div className="navbar-links">
                <Link to="/">Home</Link>
            </div>
        </nav>
    );
};

export default Navbar;
