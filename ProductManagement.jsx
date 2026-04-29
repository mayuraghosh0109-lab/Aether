import { useState, useEffect } from 'react';

function ProductManagement() {
    const [products, setProducts] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        id: null,
        name: '',
        category: '',
        price: '',
        description: ''
    });

    useEffect(() => {
        const saved = localStorage.getItem('aether_products');
        if (saved) {
            setProducts(JSON.parse(saved));
        }
    }, []);

    const saveProducts = (updated) => {
        localStorage.setItem('aether_products', JSON.stringify(updated));
        setProducts(updated);
    };

    const handleAdd = () => {
        setEditingId('new');
        setFormData({
            id: Date.now(),
            name: '',
            category: '',
            price: '',
            description: ''
        });
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setFormData(product);
    };

    const handleSave = () => {
        let updated;

        if (editingId === 'new') {
            updated = [...products, formData];
        } else {
            updated = products.map((p) =>
                p.id === editingId ? formData : p
            );
        }

        saveProducts(updated);
        setEditingId(null);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this product?')) {
            const updated = products.filter((p) => p.id !== id);
            saveProducts(updated);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    return (
        <div className="admin-section">
            <div className="admin-section-header">
                <div>
                    <h2>Product Management</h2>
                    <p>Manage shop items and inventory</p>
                </div>

                <button onClick={handleAdd}>
                    + Add Product
                </button>
            </div>

            {editingId && (
                <div className="admin-form">
                    <input
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                    />

                    <input
                        placeholder="Category"
                        value={formData.category}
                        onChange={(e) =>
                            setFormData({ ...formData, category: e.target.value })
                        }
                    />

                    <input
                        placeholder="Price"
                        value={formData.price}
                        onChange={(e) =>
                            setFormData({ ...formData, price: e.target.value })
                        }
                    />

                    <input
                        placeholder="Description"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                description: e.target.value
                            })
                        }
                    />

                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
                </div>
            )}

            <ul>
                {products.map((p) => (
                    <li key={p.id}>
                        <strong>{p.name}</strong> — {p.price}

                        <button onClick={() => handleEdit(p)}>Edit</button>
                        <button onClick={() => handleDelete(p.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ProductManagement;