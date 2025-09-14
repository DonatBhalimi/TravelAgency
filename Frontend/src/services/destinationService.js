import instance from "../custom-axios/axios";


export const getAllDestinations = async () => {
    try {
        const response = await instance.get("/destination");
        return response.data;
    } catch (error) {
        throw new Error('Error fetching destination');
    }
};

export const getDestinationById = async (id) => {
    try {
        const response = await instance.get(`/destination/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching destination');
    }
};

export const addDestination = async (destination) => {
    try {
        const response = await instance.post('/destination', destination, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error adding destination');
    }
};

export const updateDestination = async (id, destination) => {
    try {
        const response = await instance.put(`/destination/${id}`, destination, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error updating destination');
    }
};

export const deleteDestination = async (id) => {
    try {
        await instance.delete(`/destination/${id}`);
    } catch (error) {
        throw new Error('Error deleting destination');
    }
};
