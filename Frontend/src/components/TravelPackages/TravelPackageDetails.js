import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate  } from 'react-router-dom';
import { getTravelPackageById } from '../../services/travelPackageService';
import './travelPackageDetails.css';
import {createBooking} from "../../services/bookingService";

const TravelPackageDetails = () => {
    const { id } = useParams();
    const [packageDetails, setPackageDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await getTravelPackageById(id);
                setPackageDetails(data);
            } catch (err) {
                setError(err.message || 'Error fetching package details.');
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    const handleBooking = async () => {
        const token = localStorage.getItem('jwtToken');
        if (!token) {
            navigate('/login');
            return;
        }
        try {
            await createBooking({ travelPackageId: packageDetails.id });
            alert('Booking successful!');
            navigate('/my-bookings');
        } catch (err) {
            alert('Booking failed: ' + err.message);
        }
    };

    if (loading) return <div className="status-message">Loading...</div>;
    if (error) return <div className="status-message error">{error}</div>;
    if (!packageDetails) return <div className="status-message">Travel package not found.</div>;

    return (
        <div className="container travel-package-details">
            <div className="package-card">
                <img
                    src={packageDetails.imageUrl || 'https://via.placeholder.com/600x300?text=No+Image'}
                    alt={packageDetails.name}
                    className="package-card-image"
                />
                <div className="package-card-content">
                    <h1>{packageDetails.name}</h1>
                    <p><strong>Destination:</strong> {packageDetails.destination ? packageDetails.destination.name : 'Unknown'}</p>
                    <p><strong>Duration:</strong> {packageDetails.durationInDays ? `${packageDetails.durationInDays} days` : 'N/A'}</p>
                    <p><strong>Total Price:</strong> ${packageDetails.totalPrice.toFixed(2)}</p>
                    <p><strong>Customizable:</strong> {packageDetails.isCustomizable ? 'Yes' : 'No'}</p>
                    <div className="package-description">
                        <h2>Description</h2>
                        <p>{packageDetails.description || 'No description available.'}</p>
                    </div>
                </div>
            </div>

            <div className="associations-section">
                {packageDetails.accommodations.length > 0 && (
                    <div className="association-card">
                        <h2>Accommodations</h2>
                        <div className="association-grid">
                            {packageDetails.accommodations.map(acc => (
                                <div className="association-item" key={acc.id}>
                                    <img src={acc.imageUrl || 'https://via.placeholder.com/200x120?text=No+Image'} alt={acc.name} />
                                    <h3>{acc.name}</h3>
                                    <p>${acc.pricePerNight} per night</p>
                                    {acc.description && <p>{acc.description}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {packageDetails.meals.length > 0 && (
                    <div className="association-card">
                        <h2>Meals</h2>
                        <div className="association-grid">
                            {packageDetails.meals.map(meal => (
                                <div className="association-item" key={meal.id}>
                                    <img src={meal.imageUrl || 'https://via.placeholder.com/200x120?text=No+Image'} alt={meal.name} />
                                    <h3>{meal.name}</h3>
                                    <p>${meal.price} - {meal.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {packageDetails.activities.length > 0 && (
                    <div className="association-card">
                        <h2>Activities</h2>
                        <div className="association-grid">
                            {packageDetails.activities.map(act => (
                                <div className="association-item" key={act.id}>
                                    <img src={act.imageUrl || 'https://via.placeholder.com/200x120?text=No+Image'} alt={act.name} />
                                    <h3>{act.name}</h3>
                                    <p>${act.price} - {act.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {packageDetails.attractions.length > 0 && (
                    <div className="association-card">
                        <h2>Attractions</h2>
                        <div className="association-grid">
                            {packageDetails.attractions.map(attr => (
                                <div className="association-item" key={attr.id}>
                                    <img src={attr.imageUrl || 'https://via.placeholder.com/200x120?text=No+Image'} alt={attr.name} />
                                    <h3>{attr.name}</h3>
                                    <p>Entry Fee: ${attr.entryFee} - {attr.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {packageDetails.transports.length > 0 && (
                    <div className="association-card">
                        <h2>Transports</h2>
                        <div className="association-grid">
                            {packageDetails.transports.map(trans => (
                                <div className="association-item" key={trans.id}>
                                    <img src={trans.imageUrl || 'https://via.placeholder.com/200x120?text=No+Image'} alt={trans.name} />
                                    <h3>{trans.name}</h3>
                                    <p>${trans.price}</p>
                                    {trans.description && <p>{trans.description}</p>}
                                </div>
                            ))}
                        </div>
                        <button onClick={handleBooking} className="booking-button">Book Now</button>
                    </div>
                )}
            </div>

            <div className="back-link">
                <Link to="/travel-packages">← Back to Packages List</Link>
            </div>
        </div>
    );
};

export default TravelPackageDetails;
