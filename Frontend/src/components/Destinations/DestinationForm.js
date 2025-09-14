import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    getDestinationById,
    addDestination,
    updateDestination
} from "../../services/destinationService";
import "./destinationForm.css";

const climateOptions = [
    { value: 0, label: "Tropical" },
    { value: 1, label: "Desert" },
    { value: 2, label: "Mediterranean" },
    { value: 3, label: "Temperate" },
    { value: 4, label: "Polar" },
    { value: 5, label: "Mountainous" },
];

const DestinationForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [destination, setDestination] = useState({
        name: "",
        country: "",
        description: "",
        climate: "",
        imageUrl: ""
    });

    useEffect(() => {
        if (isEditing) {
            fetchDestination();
        }
    }, [id]);

    const fetchDestination = async () => {
        try {
            const data = await getDestinationById(id);
            setDestination({
                id: data.id,
                name: data.name || "",
                country: data.country || "",
                description: data.description || "",
                climate:
                    data.climate != null ? data.climate.toString() : "",
                imageUrl: data.imageUrl || ""
            });
        } catch (error) {
            console.error("Failed to fetch destination", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDestination((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formattedDestination = {
            ...(isEditing && { id: destination.id }),
            name: destination.name,
            country: destination.country,
            description: destination.description,
            climate: destination.climate
                ? parseInt(destination.climate, 10)
                : null,
            imageUrl: destination.imageUrl
        };

        try {
            if (isEditing) {
                await updateDestination(id, formattedDestination);
            } else {
                await addDestination(formattedDestination);
            }
            navigate("/destinations");
        } catch (error) {
            console.error("Failed to save destination", error);
        }
    };

    return (
        <div className="container">
            <h1>{isEditing ? "Edit" : "Add"} Destination</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={destination.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Country:</label>
                    <input
                        type="text"
                        name="country"
                        value={destination.country}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea
                        name="description"
                        value={destination.description}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Climate:</label>
                    <select
                        name="climate"
                        value={destination.climate}
                        onChange={handleChange}
                    >
                        <option value="">-- Select a Climate --</option>
                        {climateOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label>Image URL:</label>
                    <input
                        type="text"
                        name="imageUrl"
                        value={destination.imageUrl}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">
                    {isEditing ? "Update" : "Add"} Destination
                </button>
            </form>
        </div>
    );
};

export default DestinationForm;
