
import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { AddBroker } from '../../api/agency';

const AgencyDashboard = () => {
    const [brokerEmail, setBrokerEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleAddBroker = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const email = brokerEmail.trim();

        if (!email) {
            setError("Please enter Broker email");
            return;
        }

        try {
            setLoading(true);

            console.log("Sending Broker Email:", email);

            const res = await AddBroker(email);

            setMessage(res.data.message);
            setBrokerEmail("");

        } catch (err) {
            console.error("Add Broker Error:", err.response?.data || err);

            setError(
                err.response?.data?.message ||
                "Failed to add Broker"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout title="Agency Dashboard">
            <div className="bg-white min-h-[calc(100vh-80px)] p-6 sm:p-8 relative overflow-hidden">

                <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                <div className="relative z-10 bg-white rounded-3xl p-8 sm:p-10 shadow-lg border border-slate-100">
                    <div className="w-14 h-1.5 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full mb-5"></div>

                    <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-700 border border-cyan-100 mb-3">
                        Agency Workspace
                    </span>

                    <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                        Welcome to Agency Panel
                    </h3>

                    <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl">
                        Manage your brokers, oversee property portfolios,
                        and track agency deals seamlessly.
                    </p>
                </div>

                <div className="relative z-10 mt-8 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-100 max-w-2xl">

                    <h3 className="text-xl font-bold text-slate-800">
                        Broker Management
                    </h3>

                    <p className="text-sm text-slate-500 mt-2 mb-6">
                        Add a Broker using their registered email address.
                    </p>

                    <form onSubmit={handleAddBroker}>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Broker Email
                        </label>

                        <input
                            type="email"
                            value={brokerEmail}
                            onChange={(e) => setBrokerEmail(e.target.value)}
                            placeholder="Enter Broker registered email"
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        {message && (
                            <p className="text-green-600 text-sm mt-3">
                                {message}
                            </p>
                        )}

                        {error && (
                            <p className="text-red-600 text-sm mt-3">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold px-6 py-3 rounded-xl transition"
                        >
                            {loading ? "Adding Broker..." : "Add Broker"}
                        </button>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AgencyDashboard;
