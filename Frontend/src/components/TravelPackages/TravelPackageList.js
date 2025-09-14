import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllTravelPackages } from '../../services/travelPackageService';
import './travelPackageList.css';

const TravelPackagesList = () => {
    const [travelPackages, setTravelPackages] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTravelPackages();
    }, []);

    const fetchTravelPackages = async () => {
        try {
            const data = await getAllTravelPackages();
            setTravelPackages(data);
        } catch (error) {
            console.error("Error fetching travel packages", error);
        }
    };

    return (
        <div className="container travel-packages-list">
            <div className="header">
                <h1>Travel Packages</h1>
                <button
                    onClick={() => navigate('/travel-packages/new')}
                    className="add-package-button"
                >
                    Add New Package
                </button>
            </div>
            <div className="cards-container">
                {travelPackages.length > 0 ? (
                    travelPackages.map(pkg => (
                        <div key={pkg.id} className="card">
                            <img
                                src={pkg.imageUrl || 'https://via.placeholder.com/300x160?text=No+Image'}
                                alt={pkg.name}
                                className="card-image"
                            />
                            <div className="card-body">
                                <h2>{pkg.name}</h2>
                                <p className="card-destination">
                                    {pkg.destination?.name || "Unknown Destination"}
                                </p>
                                <p className="card-duration">
                                    {pkg.durationInDays ? `${pkg.durationInDays} Days` : "Duration N/A"}
                                </p>
                                <p className="card-price">
                                    {pkg.totalPrice ? `$${pkg.totalPrice.toFixed(2)}` : "Price N/A"}
                                </p>
                                <div className="card-actions">
                                    <Link to={`/travel-packages/edit/${pkg.id}`} className="edit-button">
                                        Edit
                                    </Link>
                                    <Link to={`/travel-packages/${pkg.id}`} className="details-button">
                                        Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No travel packages available.</p>
                )}
            </div>
        </div>
    );
};

export default TravelPackagesList;
