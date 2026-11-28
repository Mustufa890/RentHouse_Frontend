import React from 'react'
import DashboardLayout from './DashboardLayout'
import { NavLink} from 'react-router';

const OwnerDashboard = () => {
    return (
        // <DashboardLayout title="Owner Dashboard">
        //     <h3>Welcome to Owner Panel</h3>
        // </DashboardLayout>

       <DashboardLayout title="Owner Dashboard">
  <div className="bg-white min-h-[calc(100vh-80px)] p-6 sm:p-8 relative overflow-hidden">
    
    {/* Subtle Creative Background Accents */}
    <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

    <div className="relative z-10 space-y-6">

      {/* 1. Creative Welcome Hero Banner */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(8,_112,_184,_0.08)] border border-slate-100 overflow-hidden">
        
        {/* Top Decorative Gradient Accent Bar */}
        <div className="w-14 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-5"></div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3">
              Property Owner Workspace
            </span>

            <h3 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
              Welcome to Owner Panel
            </h3>

            <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl">
              Manage your listed properties, review customer visit requests, and keep your portfolio up to date.
            </p>
          </div>

          {/* Decorative Right Badge */}
          <div className="flex items-center gap-3 bg-slate-50/90 border border-slate-200/80 px-5 py-3.5 rounded-2xl shrink-0">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-700">Owner Portal</span>
          </div>
        </div>
      </div>

      {/* 2. Clickable Quick Overview Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: My Properties Link */}
        <NavLink
          to="/owner/properties"
          className="group block bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.06)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.14)] hover:border-indigo-200 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
              Portfolio
            </span>
          </div>
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
              My Properties
            </h4>
            <svg className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            View and manage all your houses, flats, apartments, and commercial shops in one place.
          </p>
        </NavLink>

        {/* Card 2: Visit Bookings Link */}
        <NavLink
          to="/owner/bookings"
          className="group block bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.06)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.14)] hover:border-cyan-200 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-cyan-50 text-cyan-700 border border-cyan-100">
              Schedule
            </span>
          </div>
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-slate-800 group-hover:text-cyan-600 transition-colors">
              Visit Bookings
            </h4>
            <svg className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Check upcoming property tour dates, customer details, and visitor messages.
          </p>
        </NavLink>

        {/* Card 3: Create Property Link */}
        <NavLink
          to="/create-property"
          className="group block bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.06)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.14)] hover:border-emerald-200 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
              Publish
            </span>
          </div>
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
              Create Property
            </h4>
            <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            List a new property for sale or rent with photos, videos, pricing, and location details.
          </p>
        </NavLink>

      </div>

      {/* 3. Owner Guidelines & Quick Tips Strip */}
      <div className="bg-gradient-to-r from-indigo-50/70 via-white to-cyan-50/70 rounded-3xl p-6 sm:p-8 border border-indigo-100/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="text-base font-extrabold text-slate-800">
              Tips for Faster Property Responses
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Upload clear high-resolution photos and videos, mention accurate area measurements, and respond promptly to customer visit requests.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 bg-white px-4 py-2.5 rounded-2xl border border-indigo-100 shrink-0 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
          <span>Verified Owner Access</span>
        </div>
      </div>

    </div>

  </div>
</DashboardLayout>


    )
}

export default OwnerDashboard;