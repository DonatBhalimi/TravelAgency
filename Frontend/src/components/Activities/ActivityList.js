import React, { useState, useEffect } from 'react';
import { getAllActivities, deleteActivity } from '../../services/activityService';
import { useNavigate } from 'react-router-dom';
import './activityList.css';

const ActivityList = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchActivities();
    }, []);

    const fetchActivities = async () => {
        try {
            const data = await getAllActivities();
            setActivities(data);
        } catch (error) {
            console.error('Error fetching activities:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this activity?")) {
            try {
                await deleteActivity(id);
                setActivities(prev => prev.filter(activity => activity.id !== id));
            } catch (error) {
                console.error('Error deleting activity:', error);
            }
        }
    };

    const getActivityTypeLabel = (type) => {
        switch (type) {
            case 0: return 'Cultural';
            case 1: return 'Adventure';
            case 2: return 'Leisure';
            case 3: return 'Entertainment';
            case 4: return 'Sports';
            case 5: return 'Nature';
            case 6: return 'Water';
            default: return 'Unknown';
        }
    };

    return (
        <div className="container">
            <h1>Browse Activities</h1>
            <button onClick={() => navigate("/activities/add")}>
                Add New Activity
            </button>
            {loading ? (
                <p>Loading activities...</p>
            ) : (
                <table>
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Location</th>
                        <th>Price</th>
                        <th>Duration</th>
                        <th>Activity Type</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {activities.map((activity) => (
                        <tr key={activity.id}>
                            <td>{activity.name}</td>
                            <td>{activity.description || 'No description'}</td>
                            <td>{activity.location || 'No location'}</td>
                            <td>{activity.price !== null ? activity.price : 'N/A'}</td>
                            <td>{activity.duration !== null ? activity.duration : 'N/A'}</td>
                            <td>{getActivityTypeLabel(activity.activityType)}</td>
                            <td className="actions">
                                <button onClick={() => navigate(`/activities/edit/${activity.id}`)}>
                                    Edit
                                </button>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(activity.id)}
                                >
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

export default ActivityList;
