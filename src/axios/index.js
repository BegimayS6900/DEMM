import axios from 'axios';

const API_URL = 'https://68cb99a9716562cf50742706.mockapi.io/shop';

const api = axios.create({
    baseURL: API_URL,
});

// Добавляем параметр category к запросу
export const fetchShopItems = (category) => {
    const params = category ? { category: category } : {};
    return api.get('/', { params });
};

export default api;
