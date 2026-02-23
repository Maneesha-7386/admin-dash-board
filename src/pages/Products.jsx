import React, { useState, useEffect } from 'react';
import { useSearch } from '../context/SearchContext';
import './Products.css';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { searchTerm } = useSearch();

    // Edit Modal State
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [editFormData, setEditFormData] = useState({
        title: '',
        price: '',
        category: ''
    });

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Simulating a slightly longer load to show the spinner
                const response = await fetch('https://fakestoreapi.com/products');
                if (!response.ok) throw new Error('Failed to fetch products');
                const data = await response.json();
                setProducts(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    const handleEditClick = (product) => {
        setSelectedProduct(product);
        setEditFormData({
            title: product.title,
            price: product.price,
            category: product.category
        });
        setShowEditModal(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSaveEdit = (e) => {
        e.preventDefault();
        setProducts(products.map(p =>
            p.id === selectedProduct.id
                ? { ...p, ...editFormData, price: parseFloat(editFormData.price) }
                : p
        ));
        setShowEditModal(false);
    };

    const handleCancelEdit = () => {
        setShowEditModal(false);
        setSelectedProduct(null);
    };

    const filteredProducts = products.filter(product =>
        (product.title?.toLowerCase() || '').includes((searchTerm || '').toLowerCase()) ||
        (product.category?.toLowerCase() || '').includes((searchTerm || '').toLowerCase())
    );

    return (
        <div className="products-container fade-in">
            <div className="products-header">
                <div className="page-header-text">
                    <h1 className="page-title">Products</h1>
                    <p className="page-subtitle">Manage your inventory and pricing</p>
                </div>
                <button className="btn btn-primary" onClick={() => alert('Add Product Modal')}>
                    <span>+</span> Add Product
                </button>
            </div>

            <div className="table-container">
                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading products...</p>
                    </div>
                ) : error ? (
                    <div className="error">{error}</div>
                ) : (
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map((product) => (
                                <tr key={product.id}>
                                    <td>
                                        <div className="product-title-cell">
                                            <img src={product.image} alt="" className="product-img" />
                                            <span className="user-name">{product.title.length > 40 ? product.title.substring(0, 40) + '...' : product.title}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="category-badge">{product.category}</span>
                                    </td>
                                    <td>
                                        <span className="price-tag">${product.price}</span>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <button className="action-btn edit-btn" title="Edit" onClick={() => handleEditClick(product)}>✏️</button>
                                            <button className="action-btn delete-btn" title="Delete" onClick={() => handleDelete(product.id)}>🗑️</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Edit Product</h2>
                        <form onSubmit={handleSaveEdit}>
                            <div className="form-group">
                                <label>Product Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={editFormData.title}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    name="category"
                                    value={editFormData.category}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="electronics">Electronics</option>
                                    <option value="jewelery">Jewelery</option>
                                    <option value="men's clothing">Men's Clothing</option>
                                    <option value="women's clothing">Women's Clothing</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Price ($)</label>
                                <input
                                    type="number"
                                    name="price"
                                    step="0.01"
                                    value={editFormData.price}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
