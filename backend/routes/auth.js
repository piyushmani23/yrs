const express = require('express');
const router = express.Router();

// Hardcoded credentials for simplicity as requested
const ADMIN_USERNAME = 'Admin';
const ADMIN_PASSWORD = 'Admin@123';

router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        // In a real app, we would return a JWT token here.
        // For this simple implementation, we'll just return success 
        // and let the frontend handle the "logged in" state (e.g., in localStorage).
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

module.exports = router;
