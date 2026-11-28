import React, { useState } from 'react'
import { forgotPassword } from '../api/auth';

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) =>{
  e.preventDefault();
  try {
  setLoading(true);
  const res = await forgotPassword(email);
  alert(res.data.message);
  } catch (err) {
  alert(err.response?.data?.message || "Something went wrong")  
  } finally {
  setLoading(false); 
  } 
  }
  return (
  <>
  {/* <h2>Forgot Password</h2>
  <form onSubmit={handleSubmit}>
  <input type="email" placeholder='Enter yor Email'
  value={email} onChange={(e)=>setEmail(e.target.value)}
  required
  />
  <button type='submit' disabled={loading}>
  {loading ? "Sending..." : "Send reset Link"}  
  </button>
  </form> */}

  <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
  
  {/* Subtle Creative Background Accents */}
  <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

  <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 p-8 sm:p-10 relative z-10">
    
    {/* Top Decorative Accent Bar */}
    <div className="w-12 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mx-auto mb-5"></div>

    <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent mb-6 tracking-tight">
      Forgot Password
    </h2>

    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        type="email"
        placeholder="Enter yor Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 mt-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-semibold tracking-wide shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
      >
        {loading ? "Sending..." : "Send reset Link"}
      </button>

    </form>
  </div>
</div>

  </> 
  )
}

export default ForgotPassword