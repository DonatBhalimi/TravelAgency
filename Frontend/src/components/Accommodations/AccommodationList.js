import React, { useState, useEffect } from "react";
import { getAllAccommodations, deleteAccommodation } from "../../services/accommodationService";
import { useNavigate } from "react-router-dom";
import './accommodationList.css';

const AccommodationList = () => {
    const [accommodations, setAccommodations] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAccommodations();
    }, []);

    const fetchAccommodations = async () => {
        try {
            const data = await getAllAccommodations();
            setAccommodations(data);
        } catch (error) {
            console.error("Failed to fetch accommodations", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this accommodation?")) {
            try {
                await deleteAccommodation(id);
                fetchAccommodations();
            } catch (error) {
                console.error("Failed to delete accommodation", error);
            }
        }
    };

    return (
        <div className="container">
            <h1>Browse Accommodations</h1>
            <button onClick={() => navigate("/accommodations/new")}>Add New Accommodation</button>
            <table>
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>City</th>
                    <th>Country</th>
                    <th>Price Per Night</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {accommodations.map((acc) => (
                    <tr key={acc.id}>
                        <td>{acc.name}</td>
                        <td>{acc.type}</td>
                        <td>{acc.city}</td>
                        <td>{acc.country}</td>
                        <td>{acc.pricePerNight}</td>
                        <td className="actions">
                            <button onClick={() => navigate(`/accommodations/edit/${acc.id}`)}>Edit</button>
                            <button className="delete-btn" onClick={() => handleDelete(acc.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default AccommodationList;
