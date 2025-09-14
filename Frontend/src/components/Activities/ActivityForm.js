import React, { useState, useEffect } from "react";
import { addActivity, updateActivity, getActivityById } from "../../services/activityService";
import { useParams, useNavigate } from "react-router-dom";
import "./activityForm.css";

const ActivityForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const activityTypes = [
        { value: 0, label: "Cultural" },
        { value: 1, label: "Adventure" },
        { value: 2, label: "Leisure" },
        { value: 3, label: "Entertainment" },
        { value: 4, label: "Sports" },
        { value: 5, label: "Nature" },
        { value: 6, label: "Water" },
    ];

    const [activity, setActivity] = useState({
        name: "",
        description: "",
        location: "",
        price: "",
        duration: "",
        activityType: 0,
    });

    useEffect(() => {
        if (isEditing) {
            fetchActivity();
        }
    }, [id]);

    const fetchActivity = async () => {
        try {
            const data = await getActivityById(id);
            setActivity({
                id: data.id,
                name: data.name || "",
                description: data.description || "",
                location: data.location || "",
                price: data.price || "",
                duration: data.duration || "",
                activityType: data.activityType !== undefined ? data.activityType : 0,
            });
        } catch (error) {
            console.error("Failed to fetch activity", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setActivity((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const formattedActivity = {
        ...activity,
        activityType: parseInt(activity.activityType, 10),
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await updateActivity(id, formattedActivity);
            } else {
                await addActivity(formattedActivity);
            }
            navigate("/activities");
        } catch (error) {
            console.error("Failed to save activity", error);
        }
    };

    return (
        <div className="container">
            <h1>{isEditing ? "Edit" : "Add"} Activity</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={activity.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <input
                        type="text"
                        name="description"
                        value={activity.description}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Location:</label>
                    <input
                        type="text"
                        name="location"
                        value={activity.location}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Price:</label>
                    <input
                        type="number"
                        name="price"
                        value={activity.price}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Duration:</label>
                    <input
                        type="text"
                        name="duration"
                        value={activity.duration}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Activity Type:</label>
                    <select
                        name="activityType"
                        value={activity.activityType}
                        onChange={handleChange}
                    >
                        {activityTypes.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                <button type="submit">
                    {isEditing ? "Update" : "Add"} Activity
                </button>
            </form>
        </div>
    );
};

export default ActivityForm;
