import React from 'react'
import DashboardLayout from './DashboardLayout'

const Customerdashboard = () => {
    return (
        // <DashboardLayout title="Customer Dashboard">
        //     <h3>Welcome to Customer Panel</h3>
        // </DashboardLayout>

   <DashboardLayout title="Customer Dashboard">
  <div className="bg-white min-h-[calc(100vh-80px)] p-6 sm:p-8 relative overflow-hidden">
    
    {/* Subtle Creative Background Accents */}
    <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

    {/* Creative Welcome Hero Banner */}
    <div className="relative z-10 bg-white rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 overflow-hidden">
      
      {/* Top Decorative Gradient Accent Bar */}
      <div className="w-14 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-5"></div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3">
            Customer Overview
          </span>

          <h3 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
            Welcome to Customer Panel
          </h3>

          <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl">
            Browse available properties, book property visits, and track your scheduled tours all from one place.
          </p>
        </div>

        {/* Decorative Right Badge */}
        <div className="flex items-center gap-3 bg-slate-50/90 border border-slate-200/80 px-5 py-3.5 rounded-2xl shrink-0">
          <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-sm font-semibold text-slate-700">Customer Active</span>
        </div>
      </div>

    </div>

  </div>
</DashboardLayout>


    )
}

export default Customerdashboard;