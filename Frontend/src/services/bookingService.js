import instance from "../custom-axios/axios";
import axios from "axios";

export const createBooking = async (bookingData) => {
    return instance.post(`/booking`, bookingData);
};

export const getUserBookings = async () => {
    return instance.get(`/booking`);
};

export const getUserItineraries = async () => {
    return instance.get(`booking/itineraries`);
};

export const confirmBooking = async (id) => {
    return instance.post(`/booking/confirm/${id}`);
};
export const getItineraryById = async (id) => {
    return instance.get(`/booking/itinerary/${id}`);
};

export const exportItineraryPdf = async (id) => {
    return instance.get(`/booking/itinerary/exportpdf/${id}`, { responseType: 'blob' });
};
