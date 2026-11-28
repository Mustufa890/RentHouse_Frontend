import API from "./axios";

export const Agencycreate = (data) => API.post('/agency/agency-create',data)
export const AllAgency = () => API.get('/agency/Allagency')
export const SingleAgnecy = (id) => API.get(`/agency/${id}`)
export const UpdateAgency = (id, data) => API.put(`/agency/${id}`,data)
export const DeleteAgency = (id) => API.delete(`/agency/${id}`,data)

export const AddBroker = (email) => {
    return API.post('/agency/add-broker', { email });
};
