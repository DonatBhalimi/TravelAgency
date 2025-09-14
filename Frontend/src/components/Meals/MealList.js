import React, { useState, useEffect } from "react";
import { getAllMeals, deleteMeal } from "../../services/mealService";
import { useNavigate } from "react-router-dom";
import "./mealList.css";

const MealList = () => {
    const [meals, setMeals] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMeals();
    }, []);

    const fetchMeals = async () => {
        try {
            const data = await getAllMeals();
            setMeals(data);
        } catch (error) {
            console.error("Failed to fetch meals", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this meal?")) {
            try {
                await deleteMeal(id);
                fetchMeals();
            } catch (error) {
                console.error("Failed to delete meal", error);
            }
        }
    };

    // Mapping the integer values from the DB to descriptive labels
    const mealTypeMapping = {
        0: "No Meals",
        1: "Breakfast Only",
        2: "Half Board",
        3: "Full Board",
        4: "All Inclusive"
    };

    return (
        <div className="container">
            <h1>Meal List</h1>
            <button onClick={() => navigate("/meals/new")}>Add New Meal</button>
            <table>
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Cuisine</th>
                    <th>Vegetarian</th>
                    <th>Halal</th>
                    <th>Price</th>
                    <th>Meal Type</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {meals.map((meal) => (
                    <tr key={meal.id}>
                        <td>{meal.name}</td>
                        <td>{meal.cuisine}</td>
                        <td>{meal.isVegetarian ? "Yes" : "No"}</td>
                        <td>{meal.isHalal ? "Yes" : "No"}</td>
                        <td>{meal.price}</td>
                        <td>{mealTypeMapping[meal.type] || "Unknown"}</td>
                        <td className="actions">
                            <button onClick={() => navigate(`/meals/edit/${meal.id}`)}>
                                Edit
                            </button>
                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(meal.id)}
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

export default MealList;
