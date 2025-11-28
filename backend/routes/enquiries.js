const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/enquiries.json');

const getEnquiries = () => {
    const jsonData = fs.readFileSync(dataPath);
    return JSON.parse(jsonData);
};

const saveEnquiries = (data) => {
    const stringifyData = JSON.stringify(data, null, 2);
    fs.writeFileSync(dataPath, stringifyData);
};

// POST new enquiry
router.post('/', (req, res) => {
    const enquiries = getEnquiries();
    const newEnquiry = req.body;
    newEnquiry.id = Date.now();
    newEnquiry.date = new Date().toISOString();

    enquiries.push(newEnquiry);
    saveEnquiries(enquiries);

    // Construct WhatsApp URL
    // Assuming the shop owner's number is configured here or passed in env
    // For now, we'll return the success and let frontend handle the redirection if needed
    // Or we can return the link.

    // Format: https://wa.me/<number>?text=<message>
    // Let's assume a placeholder number for now
    const ownerNumber = '919876543210'; // Replace with actual number
    const message = `New Enquiry from ${newEnquiry.name}
Email: ${newEnquiry.email}
Phone: ${newEnquiry.phone}
Product: ${newEnquiry.productName}
Message: ${newEnquiry.message}`;
    const whatsappUrl = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(message)}`;

    res.send({ success: true, message: 'Enquiry saved', whatsappUrl });
});

module.exports = router;
