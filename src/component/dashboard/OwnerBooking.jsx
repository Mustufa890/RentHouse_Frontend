
import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import API from '../../api/axios';

const OwnerBooking = () => {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchOwnerBookings = async () => {
        try {
            const token = localStorage.getItem('accessToken');

            const res = await API.get('/booking/owner-bookings', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setBookings(res.data.bookings || []);

        } catch (err) {
            console.error('Owner Booking Error:', err);
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Failed to fetch owner bookings'
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOwnerBookings();
    }, []);

    return (
        // <DashboardLayout title="Owner Bookings">

        //     <h3>Property Visit Requests</h3>

        //     {loading && <p>Loading bookings...</p>}

        //     {error && (
        //         <p style={{ color: 'red' }}>{error}</p>
        //     )}

        //     {!loading && !error && bookings.length === 0 && (
        //         <p>No bookings found for your properties.</p>
        //     )}

        //     {bookings.map((item) => (

        //         <div
        //             key={item._id}
        //             style={{
        //                 border: '1px solid #ddd',
        //                 padding: '15px',
        //                 marginBottom: '15px',
        //                 borderRadius: '8px'
        //             }}
        //         >

        //             <h3>Property Details</h3>

        //             {item.property?.media?.map((media, index) => (
        //                 media.resource_type === 'image' ? (
        //                     <img
        //                         key={index}
        //                         src={media.url}
        //                         alt={item.property.title}
        //                         width="180"
        //                         height="130"
        //                         style={{
        //                             objectFit: 'cover',
        //                             margin: '5px'
        //                         }}
        //                     />
        //                 ) : null
        //             ))}

        //             <h4>Property: {item.property?.title}</h4>

        //             <p>Price: Rs. {item.property?.price}</p>
        //             <p>Address: {item.property?.address}</p>

        //             <hr />

        //             <h3>Customer Details</h3>

        //             <p>Name: {item.customer?.name}</p>
        //             <p>Email: {item.customer?.email}</p>
        //             <p>Phone: {item.customer?.phone}</p>

        //             <hr />

        //             <h3>Booking Details</h3>

        //             <p>
        //                 Visit Date: {
        //                     item.visitDate
        //                         ? new Date(item.visitDate).toLocaleString()
        //                         : 'N/A'
        //                 }
        //             </p>

        //             <p>Message: {item.message || 'No message'}</p>

        //             <p>
        //                 Status: <strong>{item.status}</strong>
        //             </p>

        //         </div>
        //     ))}

        // </DashboardLayout>


        <DashboardLayout title="Owner Bookings">
  <div className="bg-white min-h-[calc(100vh-140px)] relative overflow-hidden">

    {/* Top Section Header */}
    <div className="mb-6">
      <div className="w-12 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-3"></div>
      <h3 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
        Property Visit Requests
      </h3>
    </div>

    {/* Loading State */}
    {loading && (
      <div className="flex items-center gap-3 p-6 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_rgba(8,_112,_184,_0.06)] text-indigo-600 font-medium">
        <span className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></span>
        <p>Loading bookings...</p>
      </div>
    )}

    {/* Error State */}
    {error && (
      <div className="p-5 rounded-2xl bg-red-50 border border-red-100 text-red-600 font-medium text-sm mb-6">
        <p>{error}</p>
      </div>
    )}

    {/* Empty State */}
    {!loading && !error && bookings.length === 0 && (
      <div className="text-center p-12 rounded-3xl bg-white border border-slate-100 shadow-[0_20px_50px_rgba(8,_112,_184,_0.06)]">
        <p className="text-slate-500 font-medium text-base">
          No bookings found for your properties.
        </p>
      </div>
    )}

    {/* Bookings List */}
    <div className="space-y-6">
      {bookings.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.07)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.12)] transition-all duration-300 p-6 sm:p-8"
        >
          {/* Top Status & Heading Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">
              Property Details
            </h3>

            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
              Status: <strong className="font-bold">{item.status}</strong>
            </span>
          </div>

          {/* 3-Column Structured Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Section 1: Property Details (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-50/70 rounded-2xl p-5 border border-slate-100">
              {item.property?.media?.length > 0 && (
                <div className="flex gap-2.5 overflow-x-auto pb-3 mb-3">
                  {item.property?.media?.map((media, index) => (
                    media.resource_type === 'image' ? (
                      <img
                        key={index}
                        src={media.url}
                        alt={item.property.title}
                        className="w-44 h-32 object-cover rounded-xl border border-slate-200/70 shrink-0"
                      />
                    ) : null
                  ))}
                </div>
              )}

              <h4 className="text-base font-bold text-slate-800">
                Property: {item.property?.title}
              </h4>

              <p className="text-base font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent mt-1">
                Price: Rs. {item.property?.price}
              </p>

              <p className="text-xs text-slate-500 mt-2">
                <span className="font-semibold text-slate-700">Address:</span> {item.property?.address}
              </p>
            </div>

            {/* Section 2: Customer Details (3 Cols) */}
            <div className="lg:col-span-3 bg-slate-50/70 rounded-2xl p-5 border border-slate-100 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-50 text-cyan-700 border border-cyan-100 mb-3">
                  Customer Details
                </span>
                <h3 className="text-base font-bold text-slate-800 mb-3">
                  Customer Details
                </h3>

                <div className="space-y-2 text-xs text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-800">Name:</span> {item.customer?.name}
                  </p>
                  <p className="break-all">
                    <span className="font-semibold text-slate-800">Email:</span> {item.customer?.email}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Phone:</span> {item.customer?.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Booking Details (4 Cols) */}
            <div className="lg:col-span-4 bg-indigo-50/40 rounded-2xl p-5 border border-indigo-100/70 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-100/80 text-indigo-700 mb-3">
                  Schedule & Note
                </span>
                <h3 className="text-base font-bold text-slate-800 mb-3">
                  Booking Details
                </h3>

                <div className="space-y-2.5 text-xs text-slate-600">
                  <p className="bg-white px-3.5 py-2.5 rounded-xl border border-indigo-100/80 text-slate-700">
                    <span className="font-semibold text-indigo-600">Visit Date:</span>{' '}
                    {item.visitDate
                      ? new Date(item.visitDate).toLocaleString()
                      : 'N/A'}
                  </p>

                  <p className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-100 text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-800">Message:</span>{' '}
                    {item.message || 'No message'}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>

  </div>
</DashboardLayout>

    );
};

export default OwnerBooking;
