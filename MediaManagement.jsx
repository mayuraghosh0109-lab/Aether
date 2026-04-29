import { useState, useEffect } from 'react';

function MediaManagement() {
    const [media, setMedia] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        id: null,
        type: 'video',
        title: '',
        author: '',
        price: '',
        duration: ''
    });

    useEffect(() => {
        const saved = localStorage.getItem('aether_media');
        if (saved) {
            setMedia(JSON.parse(saved));
        }
    }, []);

    const saveMedia = (updated) => {
        localStorage.setItem('aether_media', JSON.stringify(updated));
        setMedia(updated);
    };

    const handleAdd = () => {
        setEditingId('new');
        setFormData({
            id: Date.now(),
            type: 'video',
            title: '',
            author: '',
            price: '',
            duration: ''
        });
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setFormData(item);
    };

    const handleSave = () => {
        let updated;

        if (editingId === 'new') {
            updated = [...media, formData];
        } else {
            updated = media.map((m) =>
                m.id === editingId ? formData : m
            );
        }

        saveMedia(updated);
        setEditingId(null);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this media item?')) {
            const updated = media.filter((m) => m.id !== id);
            saveMedia(updated);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    return (
        <div className="admin-section">
            <div className="admin-section-header">
                <div>
                    <h2>Media Library</h2>
                    <p>Manage videos, books, courses, and audio</p>
                </div>

                <button onClick={handleAdd}>
                    + Add Media
                </button>
            </div>

            {editingId && (
                <div className="admin-form">
                    <select
                        value={formData.type}
                        onChange={(e) =>
                            setFormData({ ...formData, type: e.target.value })
                        }
                    >
                        <option value="video">Video</option>
                        <option value="audio">Audio</option>
                        <option value="book">Book</option>
                        <option value="course">Course</option>
                    </select>

                    <input
                        placeholder="Title"
                        value={formData.title}
                        onChange={(e) =>
                            setFormData({ ...formData, title: e.target.value })
                        }
                    />

                    <input
                        placeholder="Author"
                        value={formData.author}
                        onChange={(e) =>
                            setFormData({ ...formData, author: e.target.value })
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
                        placeholder="Duration (optional)"
                        value={formData.duration}
                        onChange={(e) =>
                            setFormData({ ...formData, duration: e.target.value })
                        }
                    />

                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
                </div>
            )}

            <ul>
                {media.map((m) => (
                    <li key={m.id}>
                        <strong>{m.title}</strong> ({m.type}) — {m.price}

                        <button onClick={() => handleEdit(m)}>Edit</button>
                        <button onClick={() => handleDelete(m.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default MediaManagement;