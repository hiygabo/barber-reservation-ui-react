import api from './api'

export const getSchedules = async (date)=>{
    const response = await api.get(`schedules/available/${date}/`)
    return response.data;
}