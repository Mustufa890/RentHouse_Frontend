
import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { MyBooking as GetMyBookings, CancelBooking } from '../../api/booking';

const MyBooking = () => {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [cancelLoading, setCancelLoading] = useState('');

    const fetchBookings = async () => {
        try {
            const res = await GetMyBookings();
            setBookings(res.data.bookings || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Failed to fetch bookings'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (bookingId) => {
        const confirmCancel = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmCancel) return;

        try {
            setCancelLoading(bookingId);

            await CancelBooking(bookingId);

            alert('Booking cancelled successfully');

            await fetchBookings();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                'Failed to cancel booking'
            );
        } finally {
            setCancelLoading('');
        }
    };

    return (
        // <DashboardLayout title="My Bookings">

        //     <h3>My Property Bookings</h3>

        //     {loading && <p>Loading bookings...</p>}

        //     {error && <p style={{ color: 'red' }}>{error}</p>}

        //     {!loading && !error && bookings.length === 0 && (
        //         <p>You have not booked any property yet.</p>
        //     )}

        //     {bookings.map((booking) => {

        //         const property = booking.property;

        //         return (
        //             <div
        //                 key={booking._id}
        //                 style={{
        //                     border: '1px solid #ddd',
        //                     padding: '15px',
        //                     marginBottom: '20px',
        //                     borderRadius: '8px'
        //                 }}
        //             >

        //                 {property ? (
        //                     <>
        //                         <h3>{property.title}</h3>

        //                         {property.media?.map((item, index) => (
        //                             item.resource_type === 'image' ? (
        //                                 <img
        //                                     key={index}
        //                                     src={item.url}
        //                                     alt={property.title}
        //                                     width="180"
        //                                     height="130"
        //                                     style={{
        //                                         objectFit: 'cover',
        //                                         margin: '5px',
        //                                         borderRadius: '8px'
        //                                     }}
        //                                 />
        //                             ) : null
        //                         ))}

        //                         <p>Price: Rs. {property.price}</p>
        //                         <p>Type: {property.propertyType}</p>
        //                         <p>Purpose: {property.purpose}</p>
        //                         <p>Address: {property.address}</p>
        //                     </>
        //                 ) : (
        //                     <p>Property details are unavailable.</p>
        //                 )}

        //                 <hr />

        //                 <h4>Booking Details</h4>

        //                 <p>
        //                     Booking Date: {
        //                         booking.bookingDate
        //                             ? new Date(booking.bookingDate).toLocaleDateString()
        //                             : 'N/A'
        //                     }
        //                 </p>

        //                 <p>
        //                     Visit Date: {
        //                         booking.visitDate
        //                             ? new Date(booking.visitDate).toLocaleDateString()
        //                             : 'N/A'
        //                     }
        //                 </p>

        //                 <p>Message: {booking.message || 'No message'}</p>

        //                 <p>
        //                     Status: <strong>{booking.status}</strong>
        //                 </p>

        //                 {booking.status === 'Pending' && (
        //                     <button
        //                         onClick={() => handleCancel(booking._id)}
        //                         disabled={cancelLoading === booking._id}
        //                     >
        //                         {cancelLoading === booking._id
        //                             ? 'Cancelling...'
        //                             : 'Cancel Booking'}
        //                     </button>
        //                 )}

        //             </div>
        //         );
        //     })}

        // </DashboardLayout>

        <DashboardLayout title="My Bookings">
    <div className="max-w-5xl mx-auto p-4 sm:p-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">
            My Property Bookings
        </h3>

        {loading && (
            <p className="text-slate-600 font-medium animate-pulse py-4">
                Loading bookings...
            </p>
        )}

        {error && (
            <p className="text-red-600 bg-red-50 border border-red-200 p-3 rounded-lg mb-4 text-sm font-medium">
                {error}
            </p>
        )}

        {!loading && !error && bookings.length === 0 && (
            <p className="text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center">
                You have not booked any property yet.
            </p>
        )}

        <div className="space-y-6">
            {bookings.map((booking) => {
                const property = booking.property;

                return (
                    <div
                        key={booking._id}
                        className="bg-white border border-slate-200 p-5 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    >
                        {property ? (
                            <>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">
                                    {property.title}
                                </h3>

                                <div className="flex flex-wrap gap-3 mb-4">
                                    {property.media?.map((item, index) => (
                                        item.resource_type === 'image' ? (
                                            <img
                                                key={index}
                                                src={item.url}
                                                alt={property.title}
                                                className="w-44 h-32 object-cover rounded-lg border border-slate-200 shadow-xs"
                                            />
                                        ) : null
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 mb-4">
                                    <p className="font-semibold text-emerald-600 text-base">
                                        Price: Rs. {property.price}
                                    </p>
                                    <p>
                                        <span className="font-semibold text-slate-900">Type:</span> {property.propertyType}
                                    </p>
                                    <p>
                                        <span className="font-semibold text-slate-900">Purpose:</span> {property.purpose}
                                    </p>
                                    <p>
                                        <span className="font-semibold text-slate-900">Address:</span> {property.address}
                                    </p>
                                </div>
                            </>
                        ) : (
                            <p className="text-slate-400 italic mb-4">
                                Property details are unavailable.
                            </p>
                        )}

                        <hr className="border-slate-200 my-4" />

                        <h4 className="text-base font-bold text-slate-800 mb-3">
                            Booking Details
                        </h4>

                        <div className="bg-slate-50 p-4 rounded-lg grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                            <p>
                                <span className="font-semibold text-slate-900">Booking Date:</span>{' '}
                                {booking.bookingDate
                                    ? new Date(booking.bookingDate).toLocaleDateString()
                                    : 'N/A'}
                            </p>

                            <p>
                                <span className="font-semibold text-slate-900">Visit Date:</span>{' '}
                                {booking.visitDate
                                    ? new Date(booking.visitDate).toLocaleDateString()
                                    : 'N/A'}
                            </p>

                            <p className="sm:col-span-2">
                                <span className="font-semibold text-slate-900">Message:</span>{' '}
                                {booking.message || 'No message'}
                            </p>

                            <p className="sm:col-span-2 flex items-center gap-2 mt-1">
                                <span className="font-semibold text-slate-900">Status:</span>
                                <strong
                                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                        booking.status === 'Pending'
                                            ? 'bg-amber-100 text-amber-800'
                                            : booking.status === 'Cancelled'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-emerald-100 text-emerald-800'
                                    }`}
                                >
                                    {booking.status}
                                </strong>
                            </p>
                        </div>

                        {booking.status === 'Pending' && (
                            <div className="mt-4 flex justify-end">
                                <button
                                    onClick={() => handleCancel(booking._id)}
                                    disabled={cancelLoading === booking._id}
                                    className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                >
                                    {cancelLoading === booking._id
                                        ? 'Cancelling...'
                                        : 'Cancel Booking'}
                                </button>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    </div>
</DashboardLayout>

    );
};

export default MyBooking;
