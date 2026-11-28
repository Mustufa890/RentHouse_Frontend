import API from "./axios";

export const SignUp = (data) => API.post('/auth/signup',data)
export const LoginUser = (data) => API.post('/auth/login',data)
export const LogoutUser = () => API.post('/auth/logout');
export const getProfile = (config) => API.get('/auth/profile',config)
export const getAdmin = (config) => API.get('/auth/admin',config)
export const  changePassword = (data) => API.put('/auth/change-password',data)
export const  forgotPassword = (email) => {
    return API.post('/auth/forgot-password',{email})
};
export const resetPassword = (token, password)=>{
    return API.post(`/auth/reset-password/${token}`,{
     password,   
    });
};