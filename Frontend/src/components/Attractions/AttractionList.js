import React, { useState, useEffect } from "react";
import { getAllAttractions, deleteAttraction } from "../../services/attractionService";
import { useNavigate } from "react-router-dom";
import "./attractionList.css";

const AttractionList = () => {
    const [attractions, setAttractions] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAttractions();
    }, []);

    const fetchAttractions = async () => {
        try {
            const data = await getAllAttractions();
            setAttractions(data);
        } catch (error) {
            console.error("Error fetching attractions:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this attraction?")) {
            try {
                await deleteAttraction(id);
                setAttractions((prev) => prev.filter((attraction) => attraction.id !== id));
            } catch (error) {
                console.error("Error deleting attraction:", error);
            }
        }
    };

    return (
        <div className="container">
            <h1>Browse Attractions</h1>
            <button onClick={() => navigate("/attractions/add")}>
                Add New Attraction
            </button>
            {loading ? (
                <p>Loading attractions...</p>
            ) : (
                <table>
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Location</th>
                        <th>Entry Fee</th>
                        <th>Opening Time</th>
                        <th>Closing Time</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {attractions.map((attraction) => (
                        <tr key={attraction.id}>
                            <td>{attraction.name}</td>
                            <td>{attraction.description || "No description"}</td>
                            <td>{attraction.location || "No location"}</td>
                            <td>{attraction.entryFee || "N/A"}</td>
                            <td>{attraction.openingTime || "N/A"}</td>
                            <td>{attraction.closingTime || "N/A"}</td>
                            <td className="actions">
                                <button onClick={() => navigate(`/attractions/edit/${attraction.id}`)}>
                                    Edit
                                </button>
                                <button className="delete-btn" onClick={() => handleDelete(attraction.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default AttractionList;
