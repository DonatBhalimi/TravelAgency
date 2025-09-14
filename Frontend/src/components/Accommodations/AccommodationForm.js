import React, { useState, useEffect } from "react";
import { addAccommodation, updateAccommodation, getAccommodationById } from "../../services/accommodationService";
import { useParams, useNavigate } from "react-router-dom";
import './accommodationForm.css';

const AccommodationForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const accommodationTypes = [
        { value: 0, label: "Hotel" },
        { value: 1, label: "Airbnb" },
        { value: 2, label: "Resort" },
        { value: 3, label: "Hostel" },
        { value: 4, label: "Apartment" },
        { value: 5, label: "Villa" },
    ];

    const [accommodation, setAccommodation] = useState({
        name: "",
        type: "",
        address: "",
        city: "",
        country: "",
        stars: "",
        pricePerNight: "",
        amenities: [],
        contactNumber: "",
        website: ""
    });

    useEffect(() => {
        if (isEditing) {
            fetchAccommodation();
        }
    }, [id]);

    const fetchAccommodation = async () => {
        try {
            const data = await getAccommodationById(id);
            data.amenities = data.amenities || [];
            setAccommodation(data);
        } catch (error) {
            console.error("Failed to fetch accommodation", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAccommodation((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAmenitiesChange = (e) => {
        const amenities = e.target.value.split(",").map(item => item.trim());
        setAccommodation((prev) => ({ ...prev, amenities }));
    };

    const formattedAccommodation = {
        ...accommodation,
        amenities: accommodation.amenities || [],
        type: parseInt(accommodation.type, 10)
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await updateAccommodation(id, formattedAccommodation);
            } else {
                await addAccommodation(formattedAccommodation);
            }
            navigate("/accommodations");
        } catch (error) {
            console.error("Failed to save accommodation", error);
        }
    };

    return (
        <div className="container">
            <h1>{isEditing ? "Edit" : "Add"} Accommodation</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={accommodation.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Type:</label>
                    <select
                        name="type"
                        value={accommodation.type}
                        onChange={handleChange}
                    >
                        {accommodationTypes.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label>Address:</label>
                    <input
                        type="text"
                        name="address"
                        value={accommodation.address}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>City:</label>
                    <input
                        type="text"
                        name="city"
                        value={accommodation.city}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Country:</label>
                    <input
                        type="text"
                        name="country"
                        value={accommodation.country}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Stars:</label>
                    <input
                        type="number"
                        name="stars"
                        value={accommodation.stars}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Price Per Night:</label>
                    <input
                        type="number"
                        name="pricePerNight"
                        value={accommodation.pricePerNight}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Amenities (comma separated):</label>
                    <input
                        type="text"
                        name="amenities"
                        value={accommodation.amenities.join(", ")}
                        onChange={handleAmenitiesChange}
                    />
                </div>
                <div>
                    <label>Contact Number:</label>
                    <input
                        type="text"
                        name="contactNumber"
                        value={accommodation.contactNumber}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Website:</label>
                    <input
                        type="text"
                        name="website"
                        value={accommodation.website}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">
                    {isEditing ? "Update" : "Add"} Accommodation
                </button>
            </form>
        </div>
    );
};

export default AccommodationForm;
