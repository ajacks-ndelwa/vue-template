import axios from 'axios'
import { router } from './main'

export const axiosInstance = axios.create({
    baseURL: 'hapa weka backend URL',
    headers: {
        Accept: 'application/json',
    }
})

//Request interceptors
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
            return config
        }
        return config
    },
    (error) => Promise.reject(error),
)

//Response interceptors
axiosInstance.interceptors.response.use(
    (response) => response, //hapa response inakuja kama inayotuma utaibreak ukiipata
    (error) => {
        //Hapa tunahandle unauthenticate requests
        if (error.response && error.response.status === 401) {
            router.push('/login')
        }
        throw error
    })