import { useState, useEffect } from 'react';

function SubscriptionManagement() {
    const [subscriptions, setSubscriptions] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        id: null,
        name: '',
        price: '',
        duration: '',
        features: ''
    });

    useEffect(() => {
        const saved = localStorage.getItem('aether_subscriptions');
        if (saved) {
            setSubscriptions(JSON.parse(saved));
        }
    }, []);

    const saveSubs = (updated) => {
        localStorage.setItem('aether_subscriptions', JSON.stringify(updated));
        setSubscriptions(updated);
    };

    const handleAdd = () => {
        setEditingId('new');
        setFormData({
            id: Date.now(),
            name: '',
            price: '',
            duration: '',
            features: ''
        });
    };

    const handleEdit = (sub) => {
        setEditingId(sub.id);
        setFormData({
            ...sub,
            features: Array.isArray(sub.features)
                ? sub.features.join(', ')
                : sub.features
        });
    };

    const handleSave = () => {
        const subData = {
            ...formData,
            features: formData.features
                .split(',')
                .map(f => f.trim())
                .filter(Boolean)
        };

        let updated;

        if (editingId === 'new') {
            updated = [...subscriptions, subData];
        } else {
            updated = subscriptions.map(s =>
                s.id === editingId ? subData : s
            );
        }

        saveSubs(updated);
        setEditingId(null);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this subscription?')) {
            const updated = subscriptions.filter(s => s.id !== id);
            saveSubs(updated);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    return (
        <div className="admin-section">
            <div className="admin-section-header">
                <div>
                    <h2>Subscription Boxes</h2>
                    <p>Manage monthly offerings</p>
                </div>

                <button onClick={handleAdd}>
                    + Add Box
                </button>
            </div>

            {editingId && (
                <div className="admin-form">
                    <input
                        placeholder="Box Name"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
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
                        placeholder="Duration (e.g. Monthly)"
                        value={formData.duration}
                        onChange={(e) =>
                            setFormData({ ...formData, duration: e.target.value })
                        }
                    />

                    <input
                        placeholder="Features (comma separated)"
                        value={formData.features}
                        onChange={(e) =>
                            setFormData({ ...formData, features: e.target.value })
                        }
                    />

                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
                </div>
            )}

            <ul>
                {subscriptions.map((s) => (
                    <li key={s.id}>
                        <strong>{s.name}</strong> — {s.price} ({s.duration})

                        <button onClick={() => handleEdit(s)}>Edit</button>
                        <button onClick={() => handleDelete(s.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SubscriptionManagement;