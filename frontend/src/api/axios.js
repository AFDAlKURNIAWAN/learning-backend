import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Response interceptor for better error handling
api.interceptors.response.use(
    response => response,
    error => {
        if (error.code === 'ERR_CONNECTION_REFUSED') {
            console.error('Cannot connect to server. Please make sure the backend is running on http://localhost:3000');
        } else if (error.response) {
            console.error('Server error:', error.response.data);
        } else if (error.request) {
            console.error('No response received from server');
        }
        return Promise.reject(error);
    }
);

export default api;
