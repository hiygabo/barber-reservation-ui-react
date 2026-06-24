import api from "./api"

export const createReservation = async (reserveData) =>{
    const response = await api.post('reserve/', reserveData);
    return response.data;
}

export const createReservationWithReceipt = async (formData) => {
    const response = await api.post('reserve/', formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
}

export const getReservations = async () =>{
    const response = await api.get('reservations/');
    return response.data;
}

export const acceptReservation = async (id) => {
    const response = await api.patch(`reserve/${id}/accept/`, {
        state: 'ACEPTED'
    });
    return response.data
        
    
}

