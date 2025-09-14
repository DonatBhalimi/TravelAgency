import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { addTravelPackage, updateTravelPackage, getTravelPackageById } from '../../services/travelPackageService';
import { getAllDestinations } from '../../services/destinationService';
import { getAllAccommodations } from '../../services/accommodationService';
import { getAllMeals } from '../../services/mealService';
import { getAllActivities } from '../../services/activityService';
import { getAllAttractions } from '../../services/attractionService';
import { getAllTransports } from '../../services/transportService';
import './travelPackageForm.css';

const TravelPackageForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [travelPackage, setTravelPackage] = useState({
        name: '',
        description: '',
        destinationId: '',
        durationInDays: '',
        isCustomizable: false,
        imageUrl: '',
    });

    const [selectedAccommodations, setSelectedAccommodations] = useState([]);
    const [selectedMeals, setSelectedMeals] = useState([]);
    const [selectedActivities, setSelectedActivities] = useState([]);
    const [selectedAttractions, setSelectedAttractions] = useState([]);
    const [selectedTransports, setSelectedTransports] = useState([]);

    const [destinations, setDestinations] = useState([]);
    const [accommodations, setAccommodations] = useState([]);
    const [meals, setMeals] = useState([]);
    const [activities, setActivities] = useState([]);
    const [attractions, setAttractions] = useState([]);
    const [transports, setTransports] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const dests = await getAllDestinations();
                setDestinations(dests);
                const accs = await getAllAccommodations();
                setAccommodations(accs);
                const mealData = await getAllMeals();
                setMeals(mealData);
                const actData = await getAllActivities();
                setActivities(actData);
                const attrData = await getAllAttractions();
                setAttractions(attrData);
                const transpData = await getAllTransports();
                setTransports(transpData);
            } catch (error) {
                console.error('Error fetching available options:', error);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (isEditing) {
            const fetchPackage = async () => {
                try {
                    const data = await getTravelPackageById(id);
                    setTravelPackage({
                        name: data.name || '',
                        description: data.description || '',
                        destinationId: data.destination ? data.destination.id : '',
                        durationInDays: data.durationInDays || '',
                        isCustomizable: data.isCustomizable || false,
                        imageUrl: data.imageUrl || '',
                    });
                    setSelectedAccommodations(data.packageAccommodations?.map(pa => pa.accommodationId) || []);
                    setSelectedMeals(data.packageMeals?.map(pm => pm.mealId) || []);
                    setSelectedActivities(data.packageActivities?.map(pa => pa.activityId) || []);
                    setSelectedAttractions(data.packageAttractions?.map(pa => pa.attractionId) || []);
                    setSelectedTransports(data.packageTransports?.map(pt => pt.transportId) || []);
                } catch (error) {
                    console.error('Failed to fetch travel package:', error);
                }
            };
            fetchPackage();
        }
    }, [id, isEditing]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setTravelPackage((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleMultiSelectChange = (e, setter) => {
        const options = e.target.options;
        const selected = [];
        for (let i = 0, len = options.length; i < len; i++) {
            if (options[i].selected) {
                selected.push(options[i].value);
            }
        }
        setter(selected);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...travelPackage,
            durationInDays: parseInt(travelPackage.durationInDays, 10),
            destination: travelPackage.destinationId ? { id: travelPackage.destinationId } : null,
            packageAccommodations: selectedAccommodations.map(id => ({ accommodationId: id })),
            packageMeals: selectedMeals.map(id => ({ mealId: id })),
            packageActivities: selectedActivities.map(id => ({ activityId: id })),
            packageAttractions: selectedAttractions.map(id => ({ attractionId: id })),
            packageTransports: selectedTransports.map(id => ({ transportId: id })),
        };

        try {
            if (isEditing) {
                await updateTravelPackage(id, payload);
            } else {
                await addTravelPackage(payload);
            }
            navigate('/travel-packages');
        } catch (error) {
            console.error('Error saving travel package:', error);
        }
    };

    return (
        <div className="container travel-package-form">
            <h1>{isEditing ? 'Edit' : 'Add'} Travel Package</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Package Name:</label>
                    <input type="text" name="name" value={travelPackage.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Description:</label>
                    <textarea name="description" value={travelPackage.description} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Destination:</label>
                    <select name="destinationId" value={travelPackage.destinationId} onChange={handleChange} required>
                        <option value="">Select a Destination</option>
                        {destinations.map((dest) => (
                            <option key={dest.id} value={dest.id}>{dest.name}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Duration (Days):</label>
                    <input type="number" name="durationInDays" value={travelPackage.durationInDays} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Customizable:</label>
                    <input type="checkbox" name="isCustomizable" checked={travelPackage.isCustomizable} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Image URL:</label>
                    <input type="text" name="imageUrl" value={travelPackage.imageUrl} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Accommodations:</label>
                    <select multiple value={selectedAccommodations} onChange={(e) => handleMultiSelectChange(e, setSelectedAccommodations)}>
                        {accommodations.map((acc) => (
                            <option key={acc.id} value={acc.id}>{acc.name} (${acc.price})</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Meals:</label>
                    <select multiple value={selectedMeals} onChange={(e) => handleMultiSelectChange(e, setSelectedMeals)}>
                        {meals.map((meal) => (
                            <option key={meal.id} value={meal.id}>{meal.name} (${meal.price})</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Activities:</label>
                    <select multiple value={selectedActivities} onChange={(e) => handleMultiSelectChange(e, setSelectedActivities)}>
                        {activities.map((activity) => (
                            <option key={activity.id} value={activity.id}>{activity.name} (${activity.price})</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Attractions:</label>
                    <select multiple value={selectedAttractions} onChange={(e) => handleMultiSelectChange(e, setSelectedAttractions)}>
                        {attractions.map((attraction) => (
                            <option key={attraction.id} value={attraction.id}>{attraction.name} (${attraction.price})</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Transports:</label>
                    <select multiple value={selectedTransports} onChange={(e) => handleMultiSelectChange(e, setSelectedTransports)}>
                        {transports.map((transport) => (
                            <option key={transport.id} value={transport.id}>{transport.name} (${transport.price})</option>
                        ))}
                    </select>
                </div>
                <button type="submit">{isEditing ? 'Update' : 'Add'} Package</button>
            </form>
        </div>
    );
};

export default TravelPackageForm;
