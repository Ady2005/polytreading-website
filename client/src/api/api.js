import axios from 'axios';

const apiClient = axios.create({
    baseURL:'http://localhost:3000',
    withCredentials:true,
    headers:{
        'Content-Type':'application/json'
    }
})


export const loginUser = async(email,password) =>{
    const res = await apiClient.post('/auth/login',{email,password})
    return res.data;
}


export const getPortfolio = async () => {
    const response = await apiClient.get('/user/portfolio');
    return response.data;
};

export const getMyOrders = async () => {
    const response = await apiClient.get('/order/my_orders');
    return response.data;
}

export const placeOrder = async (orderData) => {
    const response = await apiClient.post('/order/place-order', orderData);
    return response.data;
}

export const getEvents = async () => {
    const response = await apiClient.get('/order/events');
    return response.data;
}

export const getEventById = async (id) => {
    const response = await apiClient.get(`/order/events/${id}`);
    return response.data.data; // API returns { success, data }
}
