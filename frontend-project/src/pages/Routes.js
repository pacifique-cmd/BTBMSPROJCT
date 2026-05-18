// ============================================================
// FILE: src/pages/Routes.js
// PURPOSE: Bus route management page
// Features: Add new route (INSERT only per exam spec)
//           Display all routes in a table
// Note: 4 default routes are pre-loaded from the database
// ============================================================

import React, { useState, useEffect } from 'react';
import { routeAPI } from '../services/api';

const Routes = () => {
  // Form state for adding a new route
  const [form, setForm] = useState({
    routeCode: '',
    origin: '',
    destination: '',
    distanceKm: '',
    ticketPrice: ''
  });

  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  /**
   * fetchRoutes - Load all routes from backend
   */
  const fetchRoutes = async () => {
    try {
      const response = await routeAPI.getAll();
      setRoutes(response.data.data);
    } catch (error) {
      console.error('Fetch routes error:', error);
    }
  };

  // Load routes on mount
  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /**
   * handleSubmit - Sends new route data to backend
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await routeAPI.create(form);
      setMessage({ type: 'success', text: 'Route added successfully!' });
      setForm({ routeCode: '', origin: '', destination: '', distanceKm: '', ticketPrice: '' });
      fetchRoutes();
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to add route' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🗺️ Route Management</h1>
        <p className="text-gray-500 text-sm mt-1">Manage Kigali Express Bus intercity routes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ── Add Route Form ── */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b">
              Add New Route
            </h2>

            {message.text && (
              <div className={`mb-4 p-3 rounded-lg text-sm ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {message.type === 'success' ? '✅' : '❌'} {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Route Code */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Route Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="routeCode"
                  value={form.routeCode}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm uppercase"
                  placeholder="e.g. KGL-GIT"
                  maxLength={20}
                  required
                />
              </div>

              {/* Origin */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Origin <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="origin"
                  value={form.origin}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  placeholder="e.g. Kigali"
                  required
                />
              </div>

              {/* Destination */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Destination <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  placeholder="e.g. Gitarama"
                  required
                />
              </div>

              {/* Distance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Distance (km) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="distanceKm"
                  value={form.distanceKm}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  placeholder="e.g. 85"
                  min="1"
                  required
                />
              </div>

              {/* Ticket Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ticket Price (RWF) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="ticketPrice"
                  value={form.ticketPrice}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  placeholder="e.g. 1000"
                  min="0"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2.5 rounded-lg font-medium text-sm transition"
              >
                {loading ? 'Adding...' : 'Add Route'}
              </button>
            </form>
          </div>
        </div>

        {/* ── Routes Table ── */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4 pb-2 border-b">
              <h2 className="text-lg font-semibold text-gray-700">
                All Routes ({routes.length})
              </h2>
              <button onClick={fetchRoutes} className="text-blue-600 hover:text-blue-800 text-sm">
                🔄 Refresh
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-3 font-medium text-gray-600">Route Code</th>
                    <th className="text-left p-3 font-medium text-gray-600">Origin</th>
                    <th className="text-left p-3 font-medium text-gray-600">Destination</th>
                    <th className="text-left p-3 font-medium text-gray-600">Distance (km)</th>
                    <th className="text-left p-3 font-medium text-gray-600">Price (RWF)</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-gray-400">
                        No routes found. Default routes should auto-load from the database.
                      </td>
                    </tr>
                  ) : (
                    routes.map((r) => (
                      <tr key={r.routeCode} className="border-t hover:bg-gray-50">
                        <td className="p-3 font-mono font-bold text-blue-700">{r.routeCode}</td>
                        <td className="p-3">{r.origin}</td>
                        <td className="p-3">{r.destination}</td>
                        <td className="p-3">{r.distanceKm} km</td>
                        <td className="p-3 font-medium text-green-700">
                          {parseFloat(r.ticketPrice).toLocaleString()} RWF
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

export default Routes;
