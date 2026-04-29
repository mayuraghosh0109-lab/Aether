import { useState, useEffect } from 'react';

function BookingManagement() {
    const [bookings, setBookings] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = () => {
        const savedBookings = JSON.parse(localStorage.getItem('aether_bookings') || '[]');

        const sortedBookings = savedBookings.sort(
            (a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0)
        );

        setBookings(sortedBookings);
    };

    const updateBookingStatus = (bookingId, newStatus) => {
        const updatedBookings = bookings.map(booking =>
            booking.id === bookingId ? { ...booking, status: newStatus } : booking
        );

        localStorage.setItem('aether_bookings', JSON.stringify(updatedBookings));
        setBookings(updatedBookings);
    };

    const deleteBooking = (bookingId) => {
        if (window.confirm('Are you sure you want to delete this booking?')) {
            const updatedBookings = bookings.filter(b => b.id !== bookingId);

            localStorage.setItem('aether_bookings', JSON.stringify(updatedBookings));
            setBookings(updatedBookings);
            setSelectedBooking(null);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);

        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: '#FF9800',
            confirmed: '#2196F3',
            completed: '#4CAF50',
            cancelled: '#F44336'
        };

        return colors[status] || '#999';
    };

    const getStatusCount = (status) => {
        if (status === 'all') return bookings.length;
        return bookings.filter(b => b.status === status).length;
    };

    const filteredBookings =
        filterStatus === 'all'
            ? bookings
            : bookings.filter(b => b.status === filterStatus);

    return (
        <div>
            {/* Your UI stays as-is */}
        </div>
    );
}

export default BookingManagement;