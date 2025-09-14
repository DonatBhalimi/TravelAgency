import instance from "../custom-axios/axios";


export const getAllAttractions = async () => {
    try {
        const response = await instance.get("/attraction");
        return response.data;
    } catch (error) {
        throw new Error('Error fetching attractions');
    }
};

export const getAttractionById = async (id) => {
    try {
        const response = await instance.get(`/attraction/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching attraction');
    }
};

export const addAttraction = async (attraction) => {
    try {
        const response = await instance.post('/attraction', attraction, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error adding attraction');
    }
};

export const updateAttraction = async (id, attraction) => {
    try {
        const response = await instance.put(`/attraction/${id}`, attraction, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error updating attraction');
    }
};

export const deleteAttraction = async (id) => {
    try {
        await instance.delete(`/attraction/${id}`);
    } catch (error) {
        throw new Error('Error deleting attraction');
    }
};
