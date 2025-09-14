import instance from "../custom-axios/axios";
import axios from "axios";

export async function getAllAccommodations() {
    try {
        const response = await instance.get("/accommodation");
        return response.data;
    } catch (error) {
        console.error("Error fetching accommodations:", error);
        throw error;
    }
}

export async function getAccommodationById(id) {
    try {
        const response = await instance.get(`/accommodation/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching accommodation:", error);
        throw error;
    }
}

export const addAccommodation = async (accommodation) => {
    try {
        const response = await instance.post('/accommodation', accommodation, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error adding accommodation:", error.response?.data || error);
        throw error;
    }
};


export const updateAccommodation = async (id, accommodation) => {
    try {
        const response = await instance.put(`/accommodation/${id}`, accommodation, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error updating accommodation:", error.response?.data || error);
        throw error;
    }
};


export async function deleteAccommodation(id) {
    try {
        await instance.delete(`/accommodation/${id}`);
    } catch (error) {
        console.error("Error deleting accommodation:", error);
        throw error;
    }
}