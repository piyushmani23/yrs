import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        originalPrice: '',
        sellingPrice: '',
        description: '',
        category: 'Laptops',
        rating: '5'
    });
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const navigate = useNavigate();

    const categories = ['Laptops', 'Computers', 'Accessories', 'Software', 'Repair Services'];

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/login');
    };

    const fetchProducts = () => {
        fetch(`${import.meta.env.VITE_API_URL}/api/products`)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error(err));
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setSelectedFiles(e.target.files);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = editingId
            ? `${import.meta.env.VITE_API_URL}/api/products/${editingId}`
            : `${import.meta.env.VITE_API_URL}/api/products`;
        const method = editingId ? 'PUT' : 'POST';

        const data = new FormData();
        data.append('name', formData.name);
        data.append('originalPrice', formData.originalPrice);
        data.append('sellingPrice', formData.sellingPrice);
        data.append('description', formData.description);
        data.append('category', formData.category);
        data.append('rating', formData.rating);

        for (let i = 0; i < selectedFiles.length; i++) {
            data.append('images', selectedFiles[i]);
        }

        try {
            const response = await fetch(url, {
                method: method,
                body: data // No Content-Type header, browser sets it for FormData
            });
            const result = await response.json();
            if (result.success) {
                fetchProducts();
                resetForm();
            }
        } catch (error) {
            console.error('Error saving product:', error);
        }
    };

    const resetForm = () => {
        setFormData({ name: '', originalPrice: '', sellingPrice: '', description: '', category: 'Laptops', rating: '5' });
        setSelectedFiles([]);
        setEditingId(null);
        // Reset file input manually if needed, or rely on React key
    };

    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            originalPrice: product.originalPrice || '',
            sellingPrice: product.sellingPrice || product.price || '',
            description: product.description,
            category: product.category || 'Laptops',
            rating: product.rating || '5'
        });
        setEditingId(product.id);
        setSelectedFiles([]); // Clear files on edit start
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`, {
                    method: 'DELETE'
                });
                fetchProducts();
            } catch (error) {
                console.error('Error deleting product:', error);
            }
        }
    };

    return (
        <div className="container admin-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1 style={{ margin: 0 }}>Admin Panel</h1>
                <button onClick={handleLogout} className="btn" style={{ backgroundColor: '#dc3545', color: 'white', width: 'auto' }}>Logout</button>
            </div>

            <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="form-input"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Rating (1-5)</label>
                        <input
                            type="number"
                            name="rating"
                            min="1"
                            max="5"
                            value={formData.rating}
                            onChange={handleChange}
                            className="form-input"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Product Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Market Price (₹)</label>
                        <input
                            type="number"
                            name="originalPrice"
                            value={formData.originalPrice}
                            onChange={handleChange}
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Selling Price (₹)</label>
                        <input
                            type="number"
                            name="sellingPrice"
                            value={formData.sellingPrice}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="form-input"
                        rows="4"
                    ></textarea>
                </div>

                <div className="form-group">
                    <label className="form-label">Product Images (Select multiple)</label>
                    <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        className="form-input"
                        accept="image/*"
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    {editingId ? 'Update Product' : 'Add Product'}
                </button>
                {editingId && (
                    <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>
                )}
            </form>

            <h2>Product List</h2>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td>{product.category || '-'}</td>
                            <td>{product.name}</td>
                            <td>₹{product.sellingPrice || product.price}</td>
                            <td>
                                <button onClick={() => handleEdit(product)} className="btn btn-secondary" style={{ marginRight: '10px', width: 'auto', padding: '5px 10px' }}>Edit</button>
                                <button onClick={() => handleDelete(product.id)} className="btn" style={{ backgroundColor: '#dc3545', color: 'white', borderColor: '#dc3545', width: 'auto', padding: '5px 10px' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Admin;
