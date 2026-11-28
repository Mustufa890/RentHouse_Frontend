import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import DashboardLayout from './DashboardLayout';
import { MyProperties as GetMyProperties } from '../../api/property';

const MyProperties = () => {

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProperties = async () => {
        try {
            const res = await GetMyProperties();
            setProperties(res.data.properties || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to fetch properties"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    return (
        <DashboardLayout title="My Properties">
            <div className="bg-white min-h-[calc(100vh-140px)] relative overflow-hidden">

                {/* Top Section Header with Add Property Button */}
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="w-12 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-3"></div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
                            My Listed Properties
                        </h3>
                    </div>

                    <Link
                        to="/create-property"
                        className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 shadow-[0_10px_25px_rgba(79,_70,_229,_0.25)] hover:opacity-95 transition-all"
                    >
                        + Add New Property
                    </Link>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex items-center gap-3 p-6 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_rgba(8,_112,_184,_0.06)] text-indigo-600 font-medium">
                        <span className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></span>
                        <p>Loading properties...</p>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="p-5 rounded-2xl bg-red-50 border border-red-100 text-red-600 font-medium text-sm mb-6">
                        <p>{error}</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && properties.length === 0 && (
                    <div className="text-center p-12 rounded-3xl bg-white border border-slate-100 shadow-[0_20px_50px_rgba(8,_112,_184,_0.06)]">
                        <p className="text-slate-500 font-medium text-base mb-5">
                            You have not listed any properties yet.
                        </p>
                        <Link
                            to="/create-property"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 shadow-[0_10px_25px_rgba(79,_70,_229,_0.25)] hover:opacity-95 transition-all"
                        >
                            + Add Your First Property
                        </Link>
                    </div>
                )}

                {/* Properties Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map(property => (
                        <div
                            key={property._id}
                            className="group bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.07)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.14)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
                        >
                            <div>
                                {/* Property Images Gallery Strip */}
                                <div className="bg-slate-50/80 p-3 border-b border-slate-100">
                                    <div className="flex gap-2 overflow-x-auto pb-1">
                                        {property.media?.map((item, index) => (
                                            item.resource_type === 'image' ? (
                                                <img
                                                    key={index}
                                                    src={item.url}
                                                    alt={property.title}
                                                    className="h-44 w-full min-w-[180px] object-cover rounded-2xl border border-slate-200/60 group-hover:scale-[1.02] transition-transform duration-300"
                                                />
                                            ) : null
                                        ))}
                                    </div>
                                </div>

                                {/* Property Details */}
                                <div className="p-6">
                                    {/* Purpose & Status Badges */}
                                    <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
                                            Purpose: {property.purpose}
                                        </span>

                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-700 border border-cyan-100">
                                            Status: {property.status}
                                        </span>
                                    </div>

                                    {/* Title & Price */}
                                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                        {property.title}
                                    </h3>

                                    <p className="text-xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent mt-1 mb-4">
                                        Price: Rs. {property.price}
                                    </p>

                                    {/* Specs Grid */}
                                    <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-600 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-100">
                                        <p>
                                            <span className="font-semibold text-slate-800">Type:</span> {property.propertyType}
                                        </p>
                                        <p>
                                            <span className="font-semibold text-slate-800">Area:</span> {property.area}
                                        </p>
                                        <p>
                                            <span className="font-semibold text-slate-800">Bedrooms:</span> {property.bedrooms}
                                        </p>
                                        <p>
                                            <span className="font-semibold text-slate-800">Bathrooms:</span> {property.bathrooms}
                                        </p>
                                    </div>

                                    {/* Address */}
                                    <p className="text-xs text-slate-500 mt-4 pt-3 border-t border-slate-100">
                                        <span className="font-semibold text-slate-700">Address:</span> {property.address}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </DashboardLayout>
    );
};

export default MyProperties;
