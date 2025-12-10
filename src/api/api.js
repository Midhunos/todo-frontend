import axios from "axios";

const API = axios.create({
    baseURL:"http://127.0.0.1:8000/api/",
});

export const getTask=()=>API.get("tasks/");
export const createTask=(date)=>API.post("tasks/",date);
export const updateTask=(id,date)=>API.put(`tasks/${id}/`,date);
export const deleteTask=(id)=>API.delete(`tasks/${id}/`);