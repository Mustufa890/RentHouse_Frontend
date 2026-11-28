
import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Agencycreate } from '../../api/agency';

const AgencyProfile = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        area: '',
        description: '',
        licenseNumber: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            setLoading(true);

            const res = await Agencycreate(formData);

            setMessage(res.data.message || 'Agency created successfully');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Agency creation failed'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout title="Agency Profile">
            <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow">
                <h2 className="text-2xl font-bold mb-2">
                    Create Agency Profile
                </h2>

                <p className="text-gray-500 mb-6">
                    Register your agency details.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                        ['name', 'Agency Name'],
                        ['email', 'Agency Email'],
                        ['phone', 'Phone'],
                        ['address', 'Address'],
                        ['area', 'Area'],
                        ['licenseNumber', 'License Number']
                    ].map(([name, label]) => (
                        <div key={name}>
                            <label className="block mb-1 font-medium">
                                {label}
                            </label>
                            <input
                                name={name}
                                type={name === 'email' ? 'email' : 'text'}
                                value={formData[name]}
                                onChange={handleChange}
                                required={['name', 'email', 'phone', 'address', 'area'].includes(name)}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>
                    ))}

                    <div>
                        <label className="block mb-1 font-medium">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            rows="4"
                        />
                    </div>

                    {message && (
                        <p className="text-green-600">{message}</p>
                    )}

                    {error && (
                        <p className="text-red-600">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
                    >
                        {loading ? 'Creating...' : 'Create Agency'}
                    </button>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default AgencyProfile;
