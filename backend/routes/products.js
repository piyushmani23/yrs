const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const dataPath = path.join(__dirname, '../data/products.json');

// Configure Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});

const upload = multer({ storage: storage });

const getProducts = () => {
    try {
        if (!fs.existsSync(dataPath)) {
            return [];
        }
        const jsonData = fs.readFileSync(dataPath);
        return JSON.parse(jsonData);
    } catch (error) {
        console.error("Error reading products:", error);
        return [];
    }
};

const saveProducts = (data) => {
    try {
        const stringifyData = JSON.stringify(data, null, 2);
        fs.writeFileSync(dataPath, stringifyData);
    } catch (error) {
        console.error("Error saving products:", error);
    }
};

// GET all products
router.get('/', (req, res) => {
    const products = getProducts();
    res.send(products);
});

// GET product by ID
router.get('/:id', (req, res) => {
    const products = getProducts();
    const product = products.find(p => p.id == req.params.id);
    if (product) {
        res.send(product);
    } else {
        res.status(404).send({ message: 'Product not found' });
    }
});

// POST new product
router.post('/', upload.array('images', 5), (req, res) => {
    try {
        const products = getProducts();
        const images = req.files ? req.files.map(file => `http://localhost:5000/uploads/${file.filename}`) : [];

        const newProduct = {
            id: Date.now(),
            name: req.body.name,
            originalPrice: req.body.originalPrice,
            sellingPrice: req.body.sellingPrice,
            description: req.body.description,
            category: req.body.category,
            rating: req.body.rating,
            images: images
        };

        products.push(newProduct);
        saveProducts(products);
        res.send({ success: true, message: 'Product added successfully', product: newProduct });
    } catch (error) {
        console.error("Error adding product:", error);
        res.status(500).send({ success: false, message: 'Error adding product' });
    }
});

// PUT update product
router.put('/:id', upload.array('images', 5), (req, res) => {
    try {
        const products = getProducts();
        const index = products.findIndex(p => p.id == req.params.id);

        if (index !== -1) {
            const existingImages = products[index].images || [];
            const newImages = req.files ? req.files.map(file => `http://localhost:5000/uploads/${file.filename}`) : [];

            // Combine existing and new images. 
            // Note: In a real app, we might want to delete specific images, but for now we just append.
            // Or if the user cleared images in frontend, we might need to handle that.
            // Since our frontend sends all files again or nothing, let's just append for now 
            // or if we want to support replacing, we need more logic.
            // Given the simple requirement, let's append new ones to existing ones.

            const updatedProduct = {
                ...products[index],
                name: req.body.name,
                originalPrice: req.body.originalPrice,
                sellingPrice: req.body.sellingPrice,
                description: req.body.description,
                category: req.body.category,
                rating: req.body.rating,
                images: [...existingImages, ...newImages]
            };

            products[index] = updatedProduct;
            saveProducts(products);
            res.send({ success: true, message: 'Product updated successfully', product: updatedProduct });
        } else {
            res.status(404).send({ message: 'Product not found' });
        }
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).send({ success: false, message: 'Error updating product' });
    }
});

// DELETE product
router.delete('/:id', (req, res) => {
    try {
        const products = getProducts();
        const filteredProducts = products.filter(p => p.id != req.params.id);
        saveProducts(filteredProducts);
        res.send({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).send({ success: false, message: 'Error deleting product' });
    }
});

module.exports = router;
