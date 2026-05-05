import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api'
});

// Add a request interceptor to attach the token
API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        req.headers.Authorization = `Bearer ${JSON.parse(userInfo).token}`;
    }
    return req;
});

export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

export const fetchItems = (params) => API.get('/items', { params });
export const fetchItem = (id) => API.get(`/items/${id}`);
export const createItem = (itemData) => API.post('/items', itemData);
export const updateItem = (id, itemData) => API.put(`/items/${id}`, itemData);
export const deleteItem = (id) => API.delete(`/items/${id}`);

export const fetchProfile = () => API.get('/users/profile');
export const updateProfile = (userData) => API.put('/users/profile', userData);
export const fetchUserItems = () => API.get('/users/items');

export const uploadImage = (formData) => API.post('/upload', formData, {
    headers: {
        'Content-Type': 'multipart/form-data'
    }
});

export const fetchMessages = () => API.get('/messages');
export const sendMessage = (msgData) => API.post('/messages', msgData);

export const fetchAllUsers = () => API.get('/users');
export const deleteUser = (id) => API.delete(`/users/${id}`);

export default API;
