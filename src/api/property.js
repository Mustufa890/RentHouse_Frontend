import API from "./axios";

export const CreateProperty = (data) => API.post('/property/create-Property',data)
export const AllProperty = () => API.get('/property/All-property')
export const SingleProperty = (id) => API.get(`/property/${id}`)
export const Updateproperty = (id, data) => API.put(`/property/status/${id}`,data)
export const DeleteProperty = (id) => API.delete(`/property/${id}`)
export const SearchProperty = (params) => API.get('/property/search',{params})
export const MyProperties = () => API.get('/property/my-properties'); 