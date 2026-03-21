import axios from 'axios'

export const axiosInstance = axios.create({
    baseURL:import.meta.env.MODE === 'development' ? 'http://localhost:8086/api/v1': '/'
    ,withCredentials:true
})
// export const axiosInstance = axios.create({
//   baseURL: import.meta.env.MODE === 'development'
//     ? 'http://host.docker.internal:8086/api/v1'
//     : '/',
//   withCredentials: true
// });




 // in api backend remove and add localhost i added this beacuse i run in container
