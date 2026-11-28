import React, { useState } from 'react'
import { changePassword } from '../api/auth';
import { NavLink } from 'react-router';

const ChangePassword = () => {
    const [form, setForm] = useState({
    oldPassword:'',
    newPassword:''    
    })

    const submit = async(e)=>{
        e.preventDefault();
        try {
        const res = await changePassword(form)
        alert("Password Update Successfull")    
        } catch (err) {
        alert(err.response?.data?.message)    
        }
    }
  return (
  <>
  {/* <h2>Change Password</h2>
  <form onSubmit={submit}>
  <input type="password" placeholder='Enter your oldPassword'
  onChange={(e)=>setForm({...form, oldPassword:e.target.value})}
  />
  <br />
  <input type="password" placeholder='Enter your newPassword'
  onChange={(e)=>setForm({...form, newPassword:e.target.value})}
  />
  <br />
  <button>Update Password</button>
  <br />
  <NavLink to='/'>Signup</NavLink> 
  </form> */}

  <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
  
  {/* Subtle Creative Background Accents */}
  <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

  <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 p-8 sm:p-10 relative z-10">
    
    {/* Top Decorative Accent Bar */}
    <div className="w-12 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mx-auto mb-5"></div>

    <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent mb-6 tracking-tight">
      Change Password
    </h2>

    <form onSubmit={submit} className="space-y-4">

      <input
        type="password"
        placeholder="Enter your oldPassword"
        onChange={(e) => setForm({ ...form, oldPassword: e.target.value })}
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <input
        type="password"
        placeholder="Enter your newPassword"
        onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200"
      />

      <button
        className="w-full py-3.5 mt-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white font-semibold tracking-wide shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        Update Password
      </button>

      <div className="text-center pt-3 border-t border-slate-100">
        <span className="text-sm text-slate-500">Create a new account? </span>
        <NavLink
          to="/"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
        >
          Signup
        </NavLink>
      </div>

    </form>
  </div>
</div>

  </> 
  )
}

export default ChangePassword