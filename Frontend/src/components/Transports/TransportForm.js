import React, { useState, useEffect } from "react";
import { addTransport, updateTransport, getTransportById } from "../../services/transportService";
import { useParams, useNavigate } from "react-router-dom";
import "./transportForm.css";

const TransportForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const transportTypes = [
        { value: 0, label: "Flight" },
        { value: 1, label: "Train" },
        { value: 2, label: "Bus" },
        { value: 3, label: "Ferry" },
        { value: 4, label: "Rental Car" },
        { value: 5, label: "Private Transfer" },
        { value: 6, label: "Public Transport" },
        { value: 7, label: "Bicycle" },
        { value: 8, label: "Walking Tour" },
    ];

    const [transport, setTransport] = useState({
        type: 0,
        provider: "",
        departureTime: "",
        arrivalTime: "",
        price: "",
        from: "",
        to: ""
    });

    useEffect(() => {
        if (isEditing) {
            fetchTransport();
        }
    }, [id]);

    const fetchTransport = async () => {
        try {
            const data = await getTransportById(id);
            setTransport({
                id: data.id,
                type: data.type !== undefined && data.type !== null ? data.type : 0,
                provider: data.provider || "",
                departureTime: data.departureTime ? new Date(data.departureTime).toISOString().slice(0, 16) : "",
                arrivalTime: data.arrivalTime ? new Date(data.arrivalTime).toISOString().slice(0, 16) : "",
                price: data.price || "",
                from: data.from || "",
                to: data.to || ""
            });
        } catch (error) {
            console.error("Failed to fetch transport", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTransport((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formattedTransport = {
            ...transport,
            price: parseFloat(transport.price),
            type: parseInt(transport.type, 10),
            departureTime: transport.departureTime,
            arrivalTime: transport.arrivalTime,
        };

        try {
            if (isEditing) {
                await updateTransport(id, formattedTransport);
            } else {
                await addTransport(formattedTransport);
            }
            navigate("/transports");
        } catch (error) {
            console.error("Failed to save transport", error);
        }
    };

    return (
        <div className="container">
            <h1>{isEditing ? "Edit" : "Add"} Transport</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Type:</label>
                    <select name="type" value={transport.type} onChange={handleChange}>
                        {transportTypes.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label>Provider:</label>
                    <input
                        type="text"
                        name="provider"
                        value={transport.provider}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Departure Time:</label>
                    <input
                        type="datetime-local"
                        name="departureTime"
                        value={transport.departureTime}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Arrival Time:</label>
                    <input
                        type="datetime-local"
                        name="arrivalTime"
                        value={transport.arrivalTime}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Price:</label>
                    <input
                        type="number"
                        step="0.01"
                        name="price"
                        value={transport.price}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>From:</label>
                    <input
                        type="text"
                        name="from"
                        value={transport.from}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>To:</label>
                    <input
                        type="text"
                        name="to"
                        value={transport.to}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit">
                    {isEditing ? "Update" : "Add"} Transport
                </button>
            </form>
        </div>
    );
};

export default TransportForm;
