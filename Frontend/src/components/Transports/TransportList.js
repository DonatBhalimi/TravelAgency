import React, { useState, useEffect } from "react";
import { getAllTransports, deleteTransport } from "../../services/transportService";
import { useNavigate } from "react-router-dom";
import "./transportList.css";

const TransportList = () => {
    const [transports, setTransports] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTransports();
    }, []);

    const fetchTransports = async () => {
        try {
            const data = await getAllTransports();
            setTransports(data);
        } catch (error) {
            console.error("Failed to fetch transports", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this transport?")) {
            try {
                await deleteTransport(id);
                fetchTransports();
            } catch (error) {
                console.error("Failed to delete transport", error);
            }
        }
    };

    const transportTypeMapping = {
        0: "Flight",
        1: "Train",
        2: "Bus",
        3: "Ferry",
        4: "Rental Car",
        5: "Private Transfer",
        6: "Public Transport",
        7: "Bicycle",
        8: "Walking Tour"
    };

    return (
        <div className="container">
            <h1>Transport List</h1>
            <button onClick={() => navigate("/transports/new")}>Add New Transport</button>
            <table>
                <thead>
                <tr>
                    <th>Type</th>
                    <th>Provider</th>
                    <th>Departure Time</th>
                    <th>Arrival Time</th>
                    <th>Price</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {transports.map((transport) => (
                    <tr key={transport.id}>
                        <td>{transportTypeMapping[transport.type] || "Unknown"}</td>
                        <td>{transport.provider}</td>
                        <td>{transport.departureTime ? new Date(transport.departureTime).toLocaleString() : ""}</td>
                        <td>{transport.arrivalTime ? new Date(transport.arrivalTime).toLocaleString() : ""}</td>
                        <td>{transport.price}</td>
                        <td>{transport.from}</td>
                        <td>{transport.to}</td>
                        <td className="actions">
                            <button onClick={() => navigate(`/transports/edit/${transport.id}`)}>Edit</button>
                            <button className="delete-btn" onClick={() => handleDelete(transport.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransportList;
