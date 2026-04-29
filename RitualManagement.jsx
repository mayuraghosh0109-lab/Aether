import React, { useState, useEffect } from 'react';

const RitualManagement = () => {
    const [rituals, setRituals] = useState([]);
    const [editingRitual, setEditingRitual] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        symbol: '',
        title: '',
        desc: ''
    });

    useEffect(() => {
        const savedRituals = localStorage.getItem('aether_rituals');

        if (savedRituals) {
            setRituals(JSON.parse(savedRituals));
        } else {
            setRituals([
                {
                    id: 1,
                    symbol: '🌑',
                    title: 'New Moon Manifestation',
                    desc: 'Set intentions and plant seeds of transformation.'
                },
                {
                    id: 2,
                    symbol: '✂️',
                    title: 'Cord Cutting Ceremony',
                    desc: 'Release energetic ties that no longer serve you.'
                }
            ]);
        }
    }, []);

    const saveRituals = (updatedRituals) => {
        setRituals(updatedRituals);
        localStorage.setItem('aether_rituals', JSON.stringify(updatedRituals));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingRitual) {
            const updatedRituals = rituals.map((r) =>
                r.id === editingRitual.id
                    ? { ...formData, id: editingRitual.id }
                    : r
            );
            saveRituals(updatedRituals);
        } else {
            const newRitual = {
                ...formData,
                id: Date.now()
            };
            saveRituals([...rituals, newRitual]);
        }

        resetForm();
    };

    const handleEdit = (ritual) => {
        setEditingRitual(ritual);
        setFormData(ritual);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this ritual?')) {
            saveRituals(rituals.filter((r) => r.id !== id));
        }
    };

    const resetForm = () => {
        setFormData({
            symbol: '',
            title: '',
            desc: ''
        });
        setEditingRitual(null);
        setShowForm(false);
    };

    return (
        <div className="ritual-management">
            <div className="management-header">
                <h2>Rituals</h2>

                <button onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Cancel' : '+ Add Ritual'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Emoji (🌑)"
                        value={formData.symbol}
                        onChange={(e) =>
                            setFormData({ ...formData, symbol: e.target.value })
                        }
                        required
                    />

                    <input
                        type="text"
                        placeholder="Title"
                        value={formData.title}
                        onChange={(e) =>
                            setFormData({ ...formData, title: e.target.value })
                        }
                        required
                    />

                    <input
                        type="text"
                        placeholder="Description"
                        value={formData.desc}
                        onChange={(e) =>
                            setFormData({ ...formData, desc: e.target.value })
                        }
                        required
                    />

                    <button type="submit">
                        {editingRitual ? 'Update' : 'Add'}
                    </button>
                </form>
            )}

            <table>
                <thead>
                    <tr>
                        <th>Symbol</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {rituals.map((ritual) => (
                        <tr key={ritual.id}>
                            <td>{ritual.symbol}</td>
                            <td>{ritual.title}</td>
                            <td>{ritual.desc}</td>

                            <td>
                                <button onClick={() => handleEdit(ritual)}>
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(ritual.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RitualManagement;