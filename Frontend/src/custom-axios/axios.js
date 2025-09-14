import axios from "axios";

const instance = axios.create({
    baseURL: 'http://localhost:5184/api',
    headers: {
        'Access-Control-Allow-Origin': '*'
    }
});

export default instance;