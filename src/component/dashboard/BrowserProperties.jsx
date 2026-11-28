
import React, { useEffect, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import { AllProperty } from '../../api/property'
import { CreateBooking } from '../../api/booking'

const getLocalDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
};

const BrowserProperties = () => {

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [selectedProperty, setSelectedProperty] = useState(null);

    const [bookingForm, setBookingForm] = useState({
        visitDate: '',
        message: ''
    });

    const [bookingLoading, setBookingLoading] = useState(false);

    const fetchProperties = async () => {
        try {
            const res = await AllProperty();
            setProperties(res.data.properties || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch properties"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const handleBookingChange = (e) => {
        setBookingForm({
            ...bookingForm,
            [e.target.name]: e.target.value
        });
    };

   const handleBookingSubmit = async (e) => {
    e.preventDefault();

    try {
        setBookingLoading(true);

        const bookingData = {
            property: selectedProperty._id,
            visitDate: bookingForm.visitDate,
            message: bookingForm.message
        };

        console.log("Sending Booking:", bookingData);

        const res = await CreateBooking(bookingData);

        console.log("Booking Response:", res.data);

        alert("Booking created successfully!");

        setSelectedProperty(null);

        setBookingForm({
            visitDate: '',
            message: ''
        });

    } catch (err) {
        console.error("Booking Error:", err);
        console.log("Backend Response:", err.response?.data);

        alert(
            err.response?.data?.message ||
            err.response?.data?.error ||
            "Booking creation failed"
        );

    } finally {
        setBookingLoading(false);
    }
};

    return (
        // <DashboardLayout title="Browse Properties">

        //     <h3>Available Properties</h3>

        //     {loading && <p>Loading properties...</p>}

        //     {error && <p>{error}</p>}

        //     {!loading && !error && properties.length === 0 && (
        //         <p>No properties available.</p>
        //     )}

        //     <div>
        //         {properties.map((property) => (

        //             <div
        //                 key={property._id}
        //                 style={{
        //                     border: '1px solid #ddd',
        //                     padding: '15px',
        //                     marginBottom: '20px',
        //                     borderRadius: '8px'
        //                 }}
        //             >

                        
        //                 {property.media?.length > 0 ? (
        //                     property.media.map((item, index) => (
        //                         item.resource_type === "image" ? (
        //                             <img
        //                                 key={index}
        //                                 src={item.url}
        //                                 alt={property.title}
        //                                 width="250"
        //                                 height="180"
        //                                 style={{
        //                                     objectFit: "cover",
        //                                     margin: "5px",
        //                                     borderRadius: "8px"
        //                                 }}
        //                             />
        //                         ) : null
        //                     ))
        //                 ) : (
        //                     <p>No Image Available</p>
        //                 )}

        //                 <h3>{property.title}</h3>

        //                 <p>Price: Rs. {property.price}</p>
        //                 <p>Type: {property.propertyType}</p>
        //                 <p>Purpose: {property.purpose}</p>
        //                 <p>Address: {property.address}</p>
        //                 <p>Status: {property.status}</p>

        //                 {property.status === "Available" && (
        //                     <button
        //                         type="button"
        //                         onClick={() => {
        //                             setSelectedProperty(property);
        //                         }}
        //                     >
        //                         Book Visit
        //                     </button>
        //                 )}

                      
        //                 {selectedProperty?._id === property._id && (
        //                     <form onSubmit={handleBookingSubmit}>

        //                         <h3>Book Property Visit</h3>

        //                         <label>Select Visit Date and Time</label>

        //                         <input
        //                             type="datetime-local"
        //                             name="visitDate"
        //                             value={bookingForm.visitDate}
        //                             min={getLocalDateTime()}
        //                             onChange={handleBookingChange}
        //                             required
        //                         />

        //                         <br />

        //                         <textarea
        //                             name="message"
        //                             placeholder="Enter your message"
        //                             value={bookingForm.message}
        //                             onChange={handleBookingChange}
        //                         />

        //                         <br />

        //                         <button
        //                             type="submit"
        //                             disabled={bookingLoading}
        //                         >
        //                             {bookingLoading
        //                                 ? "Booking..."
        //                                 : "Confirm Booking"}
        //                         </button>

        //                         <button
        //                             type="button"
        //                             onClick={() => setSelectedProperty(null)}
        //                         >
        //                             Cancel
        //                         </button>

        //                     </form>
        //                 )}

        //             </div>

        //         ))}
        //     </div>

        // </DashboardLayout>

        <DashboardLayout title="Browse Properties">
  <div className="bg-white min-h-[calc(100vh-140px)] relative overflow-hidden">

    {/* Top Section Header with Counter */}
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pb-5 border-b border-slate-100">
      <div>
        <div className="w-12 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-3"></div>
        <h3 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent tracking-tight">
          Available Properties
        </h3>
      </div>

      <div className="flex items-center gap-2.5 bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-100 px-4 py-2 rounded-2xl">
        <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
        <span className="text-xs font-semibold text-slate-600">
          Total Listings: <strong className="text-indigo-700">{properties.length}</strong>
        </span>
      </div>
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
        <p className="text-slate-500 font-medium text-base">
          No properties available.
        </p>
      </div>
    )}

    {/* Properties Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
      {properties.map((property) => (
        <div
          key={property._id}
          className="group bg-white rounded-3xl border border-slate-100 shadow-[0_15px_40px_rgba(8,_112,_184,_0.07)] hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.14)] transition-all duration-300 overflow-hidden"
        >
          {/* Media Section */}
          <div className="bg-slate-50/80 p-3 border-b border-slate-100">
            {property.media?.length > 0 ? (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {property.media.map((item, index) =>
                  item.resource_type === "image" ? (
                    <img
                      key={index}
                      src={item.url}
                      alt={property.title}
                      className="w-full min-w-[230px] h-44 object-cover rounded-2xl border border-slate-200/60 group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : null
                )}
              </div>
            ) : (
              <div className="h-44 rounded-2xl bg-slate-100/80 border border-dashed border-slate-200 flex items-center justify-center">
                <p className="text-xs font-medium text-slate-400">No Image Available</p>
              </div>
            )}
          </div>

          {/* Card Body */}
          <div className="p-6">
            {/* Badges Row */}
            <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
                Purpose: {property.purpose}
              </span>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                  property.status === "Available"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                    : "bg-slate-100 text-slate-600 border-slate-200"
                }`}
              >
                Status: {property.status}
              </span>
            </div>

            {/* Title & Price */}
            <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
              {property.title}
            </h3>

            <p className="text-xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent mt-1 mb-4">
              Price: Rs. {property.price}
            </p>

            {/* Details Box */}
            <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-100 mb-4">
              <p>
                <span className="font-semibold text-slate-800">Type:</span> {property.propertyType}
              </p>
              <p>
                <span className="font-semibold text-slate-800">Address:</span> {property.address}
              </p>
            </div>

            {/* Book Visit Button */}
            {property.status === "Available" && selectedProperty?._id !== property._id && (
              <button
                type="button"
                onClick={() => {
                  setSelectedProperty(property);
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/35 active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                Book Visit
              </button>
            )}

            {/* Inline Booking Form */}
            {selectedProperty?._id === property._id && (
              <form
                onSubmit={handleBookingSubmit}
                className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-50/70 to-cyan-50/50 border border-indigo-100 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-indigo-900">
                    Book Property Visit
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Select Visit Date and Time
                  </label>
                  <input
                    type="datetime-local"
                    name="visitDate"
                    value={bookingForm.visitDate}
                    min={getLocalDateTime()}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-indigo-100 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    placeholder="Enter your message"
                    value={bookingForm.message}
                    onChange={handleBookingChange}
                    rows="3"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-indigo-100 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white text-xs font-semibold shadow-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  >
                    {bookingLoading ? "Booking..." : "Confirm Booking"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProperty(null)}
                    className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ))}
    </div>

  </div>
</DashboardLayout>

    );
};

export default BrowserProperties;
