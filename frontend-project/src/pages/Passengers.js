// ============================================================
// FILE: src/pages/Passengers.js
// PURPOSE: Passenger management page
// Features: Register new passenger (INSERT only per exam spec)
//           Display all passengers in a table
// ============================================================

import React, { useState, useEffect } from 'react';
import { passengerAPI } from '../services/api';

const Passengers = () => {
  // State for the registration form fields
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    telephone: '',
    nationalID: '',
    gender: ''
  });

  // State for the list of all passengers
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  /**
   * fetchPassengers - Loads all passengers from backend
   */
  const fetchPassengers = async () => {
    try {
      const response = await passengerAPI.getAll();
      setPassengers(response.data.data);
    } catch (error) {
      console.error('Fetch passengers error:', error);
    }
  };

  // Load passengers when component mounts
  useEffect(() => {
    fetchPassengers();
  }, []);

  /**
   * handleChange - Updates form state when user types in a field
   */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /**
   * handleSubmit - Sends form data to backend to register passenger
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await passengerAPI.create(form);

      // Show success message
      setMessage({ type: 'success', text: 'Passenger registered successfully!' });

      // Reset form to empty state
      setForm({ firstName: '', lastName: '', telephone: '', nationalID: '', gender: '' });

      // Refresh the passengers list
      fetchPassengers();

    } catch (error) {
      // Show error message from backend
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to register passenger' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">👤 Passenger Management</h1>
        <p className="text-gray-500 text-sm mt-1">Register new passengers for Kigali Express Bus</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ── Passenger Registration Form ── */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">
              Register New Passenger
            </h2>

            {/* Success/Error Message */}
            {message.text && (
              <div className={`mb-4 p-3 rounded-lg text-sm ${
                message.type === 'success' 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {message.type === 'success' ? '✅' : '❌'} {message.text}
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* First Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  placeholder="e.g. Jean"
                  required
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  placeholder="e.g. Habimana"
                  required
                />
              </div>

              {/* Telephone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Telephone <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="telephone"
                  value={form.telephone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  placeholder="e.g. 0788123456"
                  required
                />
              </div>

              {/* National ID */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  National ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nationalID"
                  value={form.nationalID}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  placeholder="e.g. 1199780012345678"
                  required
                />
              </div>

              {/* Gender - Dropdown Select */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender <span className="text-red-500">*</span>
                </label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm bg-white"
                  required
                >
                  <option value="">Select gender...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2.5 rounded-lg font-medium text-sm transition"
              >
                {loading ? 'Registering...' : 'Register Passenger'}
              </button>
            </form>
          </div>
        </div>

        {/* ── Passengers Data Table ── */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4 pb-2 border-b">
              <h2 className="text-lg font-semibold text-gray-700">
                All Passengers ({passengers.length})
              </h2>
              <button 
                onClick={fetchPassengers}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                🔄 Refresh
              </button>
            </div>

            {/* Scrollable table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-3 font-medium text-gray-600">ID</th>
                    <th className="text-left p-3 font-medium text-gray-600">First Name</th>
                    <th className="text-left p-3 font-medium text-gray-600">Last Name</th>
                    <th className="text-left p-3 font-medium text-gray-600">Telephone</th>
                    <th className="text-left p-3 font-medium text-gray-600">National ID</th>
                    <th className="text-left p-3 font-medium text-gray-600">Gender</th>
                  </tr>
                </thead>
                <tbody>
                  {passengers.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-gray-400">
                        No passengers registered yet. Add one using the form.
                      </td>
                    </tr>
                  ) : (
                    passengers.map((p) => (
                      <tr key={p.passengerID} className="border-t hover:bg-gray-50">
                        <td className="p-3 text-gray-500">#{p.passengerID}</td>
                        <td className="p-3 font-medium">{p.firstName}</td>
                        <td className="p-3">{p.lastName}</td>
                        <td className="p-3">{p.telephone}</td>
                        <td className="p-3 font-mono text-xs">{p.nationalID}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            p.gender === 'Male' ? 'bg-blue-100 text-blue-700' :
                            p.gender === 'Female' ? 'bg-pink-100 text-pink-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {p.gender}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Passengers;
