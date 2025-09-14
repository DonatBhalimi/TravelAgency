import instance from "../custom-axios/axios";


export const getAllTransports = async () => {
    try {
        const response = await instance.get("/transport");
        return response.data;
    } catch (error) {
        throw new Error('Error fetching meal');
    }
};

export const getTransportById = async (id) => {
    try {
        const response = await instance.get(`/transport/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching transport');
    }
};

export const addTransport = async (transport) => {
    try {
        const response = await instance.post('/transport', transport, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error adding transport');
    }
};

export const updateTransport = async (id, transport) => {
    try {
        const response = await instance.put(`/transport/${id}`, transport, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error updating transport');
    }
};

export const deleteTransport = async (id) => {
    try {
        await instance.delete(`/transport/${id}`);
    } catch (error) {
        throw new Error('Error deleting transport');
    }
};
