import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserBookings, confirmBooking } from '../../services/bookingService';
import './Booking.css';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await getUserBookings();
                setBookings(response.data);
            } catch (err) {
                setError('Error fetching bookings.');
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const getStatusBadge = (status) => {
        let statusText = "";
        let className = "";
        switch(status) {
            case 0:
                statusText = "Pending";
                className = "status-pending";
                break;
            case 1:
                statusText = "Confirmed";
                className = "status-confirmed";
                break;
            case 2:
                statusText = "Cancelled";
                className = "status-cancelled";
                break;
            default:
                statusText = "Unknown";
                className = "status-unknown";
        }
        return <span className={`status-badge ${className}`}>{statusText}</span>;
    };

    const handleConfirm = async (bookingId) => {
        try {
            await confirmBooking(bookingId);
            setBookings((prev) =>
                prev.map((booking) =>
                    booking.id === bookingId ? { ...booking, status: 1 } : booking
                )
            );
            alert('Booking confirmed and itinerary generated!');
        } catch (err) {
            alert('Failed to confirm booking: ' + (err.response?.data || err.message));
        }
    };

    if (loading) return <p className="status-message">Loading bookings...</p>;
    if (error) return <p className="status-message error">{error}</p>;

    return (
        <div className="booking-list-container">
            <h1>Your Bookings</h1>
            {bookings.map((booking) => (
                <div className="booking-card" key={booking.id}>
                    <h2>{booking.travelPackageName}</h2>
                    <p>
                        <strong>Cost:</strong> ${booking.cost.toFixed(2)}
                    </p>
                    <p>
                        <strong>Status:</strong> {getStatusBadge(booking.status)}
                    </p>
                    <p>
                        <strong>Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                    {booking.status === 0 && (
                        <button
                            onClick={() => handleConfirm(booking.id)}
                            className="confirm-button"
                        >
                            Confirm Booking
                        </button>
                    )}
                    {booking.status === 1 && (
                        <button
                            onClick={() => navigate('/my-itineraries')}
                            className="itinerary-button"
                        >
                            Go to Itinerary
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
};

export default BookingList;
