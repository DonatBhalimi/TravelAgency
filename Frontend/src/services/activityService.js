import instance from "../custom-axios/axios";


export const getAllActivities = async () => {
    try {
        const response = await instance.get("/activity");
        return response.data;
    } catch (error) {
        throw new Error('Error fetching activities');
    }
};

export const getActivityById = async (id) => {
    try {
        const response = await instance.get(`/activity/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching activity');
    }
};

export const addActivity = async (activity) => {
    try {
        const response = await instance.post('/activity', activity, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error adding activity');
    }
};

export const updateActivity = async (id, activity) => {
    try {
        const response = await instance.put(`/activity/${id}`, activity, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error updating activity');
    }
};

export const deleteActivity = async (id) => {
    try {
        await instance.delete(`/activity/${id}`);
    } catch (error) {
        throw new Error('Error deleting activity');
    }
};
