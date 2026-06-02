import axios from 'axios';


// GET DATA
export const getData = async () => {
    try {
        const respon = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
        console.log(respon.data);
        return respon.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}


// POST DATA
export const createData = async (data) => {
    try {
        const response = await axios.post(`${import.meta.env.VITE_API_URL2}${import.meta.env.VITE_API_KEY}/users`,data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}


// PUT DATA
export const updateData = async (id, data) => {
    try {
        const response = await axios.put(`${import.meta.env.VITE_API_URL2}${import.meta.env.VITE_API_KEY}/users/${id}`, data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

// DELETE DATA
export const deleteData = async (id) => {
    try {
        const response = await axios.delete(`${import.meta.env.VITE_API_URL2}${import.meta.env.VITE_API_KEY}/users/${id}`);
        console.log(response);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}