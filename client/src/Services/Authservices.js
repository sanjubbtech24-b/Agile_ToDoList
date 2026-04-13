import axios from 'axios';

const API_URL = "http://localhost:8080/api/v1";

const registerUser = (data) => {
    return axios.post(`${API_URL}/user/register`, data);
};

const loginUser = (data) => {
    return axios.post(`${API_URL}/user/login`, data);
};

const Authservices = { registerUser, loginUser};

export default Authservices;