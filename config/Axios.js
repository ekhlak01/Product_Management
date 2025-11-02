import axios from "axios";

export const  baseURL = "http://localhost:6000/product"

export const api = axios.create({
    baseURL:baseURL,
    timeout:3000
})