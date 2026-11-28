import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { resetPassword } from '../api/auth';

const ResetPassword = () => {
  const {token} = useParams();
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
   e.preventDefault()
   try {
   setLoading(true)
   const res = await resetPassword(token,password);
   alert(res.data.message);
   navigate('/')
   } catch (err) {
   alert(err.response?.data?.message || "Password reset Failed") 
   }finally{
   setLoading(false) 
   } 
  }
  return (
  <>
  <h2>Reset Password</h2>
  <input type="password" placeholder='New password'
  onChange={(e)=>setPassword(e.target.value)}
  required
  />
  <button type='submit' disabled={loading}>{loading ? "Reset" : "Reset password"}</button> 
  </>  
  )
}

export default ResetPassword