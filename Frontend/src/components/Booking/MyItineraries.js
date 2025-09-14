import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUserItineraries, exportItineraryPdf } from '../../services/bookingService';
import './MyItineraries.css';

const MyItineraries = () => {
    const [itineraries, setItineraries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchItineraries = async () => {
            try {
                const response = await getUserItineraries();
                setItineraries(response.data);
            } catch (err) {
                setError('Error fetching itineraries.');
            } finally {
                setLoading(false);
            }
        };
        fetchItineraries();
    }, []);

    const handleExportPdf = async (itineraryId) => {
        try {
            const response = await exportItineraryPdf(itineraryId);
            const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `itinerary_${itineraryId}.pdf`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            alert("Export failed: " + (error.response?.data || error.message));
        }
    };

    if (loading) return <p className="status-message">Loading itineraries...</p>;
    if (error) return <p className="status-message error">{error}</p>;
    if (itineraries.length === 0)
        return <p className="status-message">You have no itineraries yet.</p>;

    return (
        <div className="itineraries-container">
            <h1>My Itineraries</h1>
            <div className="itinerary-grid">
                {itineraries.map((itinerary) => (
                    <div className="itinerary-card" key={itinerary.id}>
                        <h2>Booking #{itinerary.bookingId}</h2>
                        <pre className="itinerary-details">{itinerary.details}</pre>
                        <button className="export-button" onClick={() => handleExportPdf(itinerary.id)}>
                            Export as PDF
                        </button>
                    </div>
                ))}
            </div>
            <div className="back-link">
                <Link to="/">← Back to Home</Link>
            </div>
        </div>
    );
};

export default MyItineraries;

