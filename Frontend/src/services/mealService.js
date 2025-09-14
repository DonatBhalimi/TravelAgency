import instance from "../custom-axios/axios";


export const getAllMeals = async () => {
    try {
        const response = await instance.get("/meal");
        return response.data;
    } catch (error) {
        throw new Error('Error fetching meal');
    }
};

export const getMealById = async (id) => {
    try {
        const response = await instance.get(`/meal/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching meal');
    }
};

export const addMeal = async (meal) => {
    try {
        const response = await instance.post('/meal', meal, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error adding meal');
    }
};

export const updateMeal = async (id, meal) => {
    try {
        const response = await instance.put(`/meal/${id}`, meal, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        console.log('Response:', response);
        return response.data;
    } catch (error) {
        throw new Error('Error updating meal');
    }
};

export const deleteMeal = async (id) => {
    try {
        await instance.delete(`/meal/${id}`);
    } catch (error) {
        throw new Error('Error deleting meal');
    }
};
