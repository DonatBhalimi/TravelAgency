import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getItineraryById } from '../../services/bookingService';
import './ItineraryDetails.css';

const ItineraryDetails = () => {
    const { id } = useParams();
    const [itinerary, setItinerary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchItinerary = async () => {
            try {
                const response = await getItineraryById(id);
                setItinerary(response.data);
            } catch (err) {
                setError(err.response?.data || 'Error fetching itinerary.');
            } finally {
                setLoading(false);
            }
        };

        fetchItinerary();
    }, [id]);

    if (loading) return <p className="status-message">Loading itinerary...</p>;
    if (error) return <p className="status-message error">{error}</p>;
    if (!itinerary) return <p className="status-message">Itinerary not found.</p>;

    return (
        <div className="itinerary-details-container">
            <h1>Your Itinerary</h1>
            <div className="itinerary-card">
                <h2>Booking #{itinerary.bookingId}</h2>
                <pre className="itinerary-text">{itinerary.details}</pre>
            </div>
            <div className="back-link">
                <Link to="/my-itineraries">← Back to My Itineraries</Link>
            </div>
        </div>
    );
};

export default ItineraryDetails;
