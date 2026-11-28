import API from "./axios";

export const CreateBooking = (data) => API.post('/booking/create-booking',data)
export const MyBooking = () => API.get('/booking/mybooking')
export const AllBooking = () => API.get('/booking/allbooking')
export const SingleBooking = (id) => API.get(`/booking/${id}`)
export const BookingStatus = (id, data) => API.put(`/booking/status/${id}`,data)
export const CancelBooking = (id) => API.put(`/booking/cancel/${id}`)