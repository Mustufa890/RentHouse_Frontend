import API from "./axios";

export const MyNotification = () => API.get('/notification/my')
export const MarkRead = (id) => API.put(`/notification/read/${id}`)
export const DeleteNotification = (id) => API.delete(`/notification/${id}`)
