import instance from "../custom-axios/axios";


export const getAllTravelPackages = async () => {
    try {
        const response = await instance.get("/travelpackage");
        return response.data;
    } catch (error) {
        throw new Error('Error fetching meal');
    }
};

export const getTravelPackageById = async (id) => {
    try {
        const response = await instance.get(`/travelpackage/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching travel package');
    }
};

export const addTravelPackage = async (travelpackage) => {
    try {
        const response = await instance.post('/travelpackage', travelpackage, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error adding travel package');
    }
};

export const updateTravelPackage = async (id, travelpackage) => {
    try {
        const response = await instance.put(`/travelpackage/${id}`, travelpackage, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        return response.data;
    } catch (error) {
        throw new Error('Error updating travel package');
    }
};

export const deleteTravelPackage = async (id) => {
    try {
        await instance.delete(`/travelpackage/${id}`);
    } catch (error) {
        throw new Error('Error deleting travel package');
    }
};
