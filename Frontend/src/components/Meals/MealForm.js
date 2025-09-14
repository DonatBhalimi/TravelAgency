import React, { useState, useEffect } from "react";
import { addMeal, updateMeal, getMealById } from "../../services/mealService";
import { useParams, useNavigate } from "react-router-dom";
import "./mealForm.css";

const MealForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const mealTypes = [
        { value: 0, label: "No Meals" },
        { value: 1, label: "Breakfast Only" },
        { value: 2, label: "Half Board" },
        { value: 3, label: "Full Board" },
        { value: 4, label: "All Inclusive" },
    ];

    const [meal, setMeal] = useState({
        name: "",
        cuisine: "",
        isVegetarian: false,
        isHalal: false,
        price: "",
        description: "",
        type: 0,
        imageUrl: "",
    });

    useEffect(() => {
        if (isEditing) {
            fetchMeal();
        }
    }, [id]);

    const fetchMeal = async () => {
        try {
            const data = await getMealById(id);
            setMeal({
                id: data.id,
                name: data.name || "",
                cuisine: data.cuisine || "",
                isVegetarian: data.isVegetarian || false,
                isHalal: data.isHalal || false,
                price: data.price || "",
                description: data.description || "",
                type: data.type !== undefined && data.type !== null ? data.type : 0,
                imageUrl: data.imageUrl || "",
            });
        } catch (error) {
            console.error("Failed to fetch meal", error);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === "checkbox" ? checked : value;
        setMeal((prev) => ({
            ...prev,
            [name]: newValue,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formattedMeal = {
            ...meal,
            price: parseFloat(meal.price),
            type: parseInt(meal.type, 10),
        };
        try {
            if (isEditing) {
                await updateMeal(id, formattedMeal);
            } else {
                await addMeal(formattedMeal);
            }
            navigate("/meals");
        } catch (error) {
            console.error("Failed to save meal", error);
        }
    };

    return (
        <div className="container">
            <h1>{isEditing ? "Edit" : "Add"} Meal</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={meal.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Cuisine:</label>
                    <input
                        type="text"
                        name="cuisine"
                        value={meal.cuisine}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Vegetarian:</label>
                    <input
                        type="checkbox"
                        name="isVegetarian"
                        checked={meal.isVegetarian}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Halal:</label>
                    <input
                        type="checkbox"
                        name="isHalal"
                        checked={meal.isHalal}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Price:</label>
                    <input
                        type="number"
                        name="price"
                        value={meal.price}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea
                        name="description"
                        value={meal.description}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Meal Type:</label>
                    <select name="type" value={meal.type} onChange={handleChange}>
                        {mealTypes.map((option) => (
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
                        value={meal.imageUrl}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">
                    {isEditing ? "Update" : "Add"} Meal
                </button>
            </form>
        </div>
    );
};

export default MealForm;
