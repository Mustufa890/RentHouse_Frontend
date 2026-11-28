import React from 'react';
import { Link } from 'react-router';
import DashboardLayout from './DashboardLayout';

const BrokerDashboard = () => {
    return (
        <DashboardLayout title="Broker Dashboard">
            <div className="relative overflow-hidden space-y-8 pb-6">

                {/* Decorative Background Glows */}
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
                <div className="absolute top-32 -left-24 w-80 h-80 bg-cyan-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                {/* Main Welcome Hero Card */}
                <div className="relative z-10 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-12 text-white shadow-[0_20px_50px_rgba(30,_27,_75,_0.25)] overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-gradient-to-tr from-indigo-500/30 to-cyan-400/30 rounded-full blur-2xl pointer-events-none"></div>

                    <div className="relative z-10 max-w-2xl">
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-cyan-300 border border-white/10 mb-4">
                            Broker Portal • Real Estate Management
                        </span>

                        <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                            Welcome to Broker Panel
                        </h3>

                        <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                            List new properties, manage your agency listings, and respond to client visit requests all from one place.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-7">
                            <Link
                                to="/create-property"
                                className="px-6 py-3.5 rounded-2xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-[0_10px_25px_rgba(6,_182,_212,_0.35)] hover:opacity-95 transition-all"
                            >
                                + Add New Property
                            </Link>

                            <Link
                                to="/broker/properties"
                                className="px-6 py-3.5 rounded-2xl font-semibold text-sm text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all"
                            >
                                My Listed Properties
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Quick Navigation Cards */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link
                        to="/create-property"
                        className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.06)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.12)] hover:-translate-y-1 transition-all duration-300"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform">
                            +
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                            Create Property
                        </h4>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                            Publish a new house, flat, apartment, or shop for rent or sale.
                        </p>
                    </Link>

                    <Link
                        to="/broker/properties"
                        className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.06)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.12)] hover:-translate-y-1 transition-all duration-300"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform">
                            🏢
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 group-hover:text-cyan-600 transition-colors">
                            My Properties
                        </h4>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                            View and manage all properties listed under your broker account.
                        </p>
                    </Link>

                    <Link
                        to="/broker/bookings"
                        className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.06)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.12)] hover:-translate-y-1 transition-all duration-300"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform">
                            📅
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                            Visit Bookings
                        </h4>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                            Check customer visit requests and approve or reject appointments.
                        </p>
                    </Link>
                </div>

            </div>
        </DashboardLayout>
    );
};

export default BrokerDashboard;
