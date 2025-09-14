import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllDestinations, deleteDestination } from "../../services/destinationService";
import "./destinationList.css";

const climateOptions = [
    { value: 0, label: "Tropical" },
    { value: 1, label: "Desert" },
    { value: 2, label: "Mediterranean" },
    { value: 3, label: "Temperate" },
    { value: 4, label: "Polar" },
    { value: 5, label: "Mountainous" },
];

const getClimateLabel = (climateValue) => {
    const match = climateOptions.find((option) => option.value === climateValue);
    return match ? match.label : "Unknown";
};

const DestinationList = () => {
    const [destinations, setDestinations] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDestinations();
    }, []);

    const fetchDestinations = async () => {
        try {
            const data = await getAllDestinations();
            setDestinations(data);
        } catch (error) {
            console.error("Error fetching destinations:", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this destination?")) {
            try {
                await deleteDestination(id);
                fetchDestinations();
            } catch (error) {
                console.error("Error deleting destination:", error);
            }
        }
    };

    return (
        <div className="container">
            <h1>Browse Destinations</h1>
            <button onClick={() => navigate("/destinations/new")}>
                Add New Destination
            </button>
            <table>
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Country</th>
                    <th>Description</th>
                    <th>Climate</th>
                    <th>Image URL</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {destinations.map((dest) => (
                    <tr key={dest.id}>
                        <td>{dest.name}</td>
                        <td>{dest.country || "No country"}</td>
                        <td>{dest.description || "No description"}</td>
                        {/**
                         * If the API returns the climate as an integer, we map it to a label via getClimateLabel
                         * If your API returns a string instead, you can simply render `dest.climate`.
                         */}
                        <td>{dest.climate != null ? getClimateLabel(dest.climate) : "N/A"}</td>
                        <td>
                            {dest.imageUrl ? (
                                <a href={dest.imageUrl} target="_blank" rel="noopener noreferrer">
                                    View
                                </a>
                            ) : (
                                "No image"
                            )}
                        </td>
                        <td className="actions">
                            <button onClick={() => navigate(`/destinations/edit/${dest.id}`)}>
                                Edit
                            </button>
                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(dest.id)}
                            >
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

export default DestinationList;
