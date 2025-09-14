import React, { useState, useEffect } from "react";
import { addAttraction, updateAttraction, getAttractionById } from "../../services/attractionService";
import { useNavigate, useParams } from "react-router-dom";
import "./attractionForm.css";

const AttractionForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [attraction, setAttraction] = useState({
        name: "",
        description: "",
        location: "",
        entryFee: "",
        openingTime: "",
        closingTime: "",
    });

    useEffect(() => {
        if (isEditing) {
            fetchAttraction();
        }
    }, [id]);

    const fetchAttraction = async () => {
        try {
            const data = await getAttractionById(id);
            setAttraction({
                id: data.id,
                name: data.name || "",
                description: data.description || "",
                location: data.location || "",
                entryFee: data.entryFee || "",
                openingTime: data.openingTime || "",
                closingTime: data.closingTime || "",
            });
        } catch (error) {
            console.error("Failed to fetch attraction", error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAttraction({ ...attraction, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await updateAttraction(id, attraction);
            } else {
                await addAttraction(attraction);
            }
            navigate("/attractions");
        } catch (error) {
            console.error("Failed to save attraction", error);
        }
    };

    return (
        <div className="container">
            <h1>{isEditing ? "Edit Attraction" : "Add New Attraction"}</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={attraction.name}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea
                        name="description"
                        value={attraction.description}
                        onChange={handleInputChange}
                    />
                </div>
                <div>
                    <label>Location:</label>
                    <input
                        type="text"
                        name="location"
                        value={attraction.location}
                        onChange={handleInputChange}
                    />
                </div>
                <div>
                    <label>Entry Fee:</label>
                    <input
                        type="number"
                        name="entryFee"
                        value={attraction.entryFee}
                        onChange={handleInputChange}
                    />
                </div>
                <div>
                    <label>Opening Time:</label>
                    <input
                        type="time"
                        name="openingTime"
                        value={attraction.openingTime}
                        onChange={handleInputChange}
                    />
                </div>
                <div>
                    <label>Closing Time:</label>
                    <input
                        type="time"
                        name="closingTime"
                        value={attraction.closingTime}
                        onChange={handleInputChange}
                    />
                </div>
                <button type="submit">
                    {isEditing ? "Update Attraction" : "Add Attraction"}
                </button>
            </form>
        </div>
    );
};

export default AttractionForm;
