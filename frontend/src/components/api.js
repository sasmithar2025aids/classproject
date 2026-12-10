import axios from "axios"

const API = axios.create({
    baseURL: import.meta.env.DEV
        ? "http://localhost:5001"
        : "https://classproject-bx8r.vercel.app"
})

export default API;