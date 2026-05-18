// ============================================================
// FILE: src/pages/Bookings.js
// PURPOSE: Booking management page with full CRUD operations
// - INSERT: Create new booking
// - READ: View all bookings
// - UPDATE: Edit existing booking
// - DELETE: Remove a booking
// (Per exam spec: delete/update/retrieve on booking form only)
// ============================================================

import React, { useState, useEffect } from 'react';
import { bookingAPI, passengerAPI, routeAPI } from '../services/api';

const Bookings = () => {
  // Form state for creating/editing bookings
  const [form, setForm] = useState({
    seatNumber: '',
    travelDate: '',
    paymentStatus: 'Pending',
    passengerID: '',
    routeCode: ''
  });

  const [bookings, setBookings] = useState([]);
  const [passengers, setPassengers] = useState([]);  // For passenger dropdown
  const [routes, setRoutes] = useState([]);           // For route dropdown
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editingId, setEditingId] = useState(null);  // null = create mode, ID = edit mode

  /**
   * fetchAllData - Load bookings, passengers, and routes simultaneously
   */
  const fetchAllData = async () => {
    try {
      const [bookingsRes, passengersRes, routesRes] = await Promise.all([
        bookingAPI.getAll(),
        passengerAPI.getAll(),
        routeAPI.getAll()
      ]);
      setBookings(bookingsRes.data.data);
      setPassengers(passengersRes.data.data);
      setRoutes(routesRes.data.data);
    } catch (error) {
      console.error('Fetch data error:', error);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /**
   * handleSubmit - Creates or updates a booking
   * If editingId is set → UPDATE; otherwise → CREATE
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (editingId) {
        // UPDATE operation - editing existing booking
        await bookingAPI.update(editingId, form);
        setMessage({ type: 'success', text: 'Booking updated successfully!' });
        setEditingId(null); // Exit edit mode
      } else {
        // INSERT operation - creating new booking
        await bookingAPI.create(form);
        setMessage({ type: 'success', text: 'Booking created successfully!' });
      }

      // Reset form and refresh bookings list
      setForm({ seatNumber: '', travelDate: '', paymentStatus: 'Pending', passengerID: '', routeCode: '' });
      fetchAllData();

    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Operation failed'
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleEdit - Populates the form with booking data for editing
   * Switches form to UPDATE mode
   */
  const handleEdit = (booking) => {
    setEditingId(booking.bookingID);
    setForm({
      seatNumber: booking.seatNumber,
      travelDate: booking.travelDate?.split('T')[0] || booking.travelDate,
      paymentStatus: booking.paymentStatus,
      passengerID: booking.passengerID,
      routeCode: booking.routeCode
    });
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * handleDelete - Deletes a booking after confirmation
   */
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking? This cannot be undone.')) return;

    try {
      await bookingAPI.delete(id);
      setMessage({ type: 'success', text: 'Booking deleted successfully!' });
      fetchAllData();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete booking' });
    }
  };

  /**
   * cancelEdit - Cancels editing and resets form to CREATE mode
   */
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ seatNumber: '', travelDate: '', paymentStatus: 'Pending', passengerID: '', routeCode: '' });
    setMessage({ type: '', text: '' });
  };

  // Helper: Get badge color for payment status
  const getStatusBadge = (status) => {
    const colors = {
      'Paid': 'bg-green-100 text-green-700',
      'Pending': 'bg-yellow-100 text-yellow-700',
      'Cancelled': 'bg-red-100 text-red-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🎫 Booking Management</h1>
        <p className="text-gray-500 text-sm mt-1">Create, view, update, and delete passenger bookings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ── Booking Form (Create/Edit) ── */}
        <div className="lg:col-span-1">
          <div className={`bg-white rounded-xl shadow-sm p-6 border-2 ${editingId ? 'border-orange-400' : 'border-gray-100'}`}>
            
            {/* Form Title changes based on mode */}
            <div className="flex justify-between items-center mb-4 pb-2 border-b">
              <h2 className="text-lg font-semibold text-gray-700">
                {editingId ? `✏️ Edit Booking #${editingId}` : '➕ New Booking'}
              </h2>
              {editingId && (
                <button onClick={cancelEdit} className="text-sm text-gray-500 hover:text-red-500">
                  Cancel
                </button>
              )}
            </div>

            {/* Status Message */}
            {message.text && (
              <div className={`mb-4 p-3 rounded-lg text-sm ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {message.type === 'success' ? '✅' : '❌'} {message.text}
              </div>
            )}

            {/* Booking Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Passenger Dropdown - populated from database */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Passenger <span className="text-red-500">*</span>
                </label>
                <select
                  name="passengerID"
                  value={form.passengerID}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
                  required
                >
                  <option value="">Select passenger...</option>
                  {passengers.map((p) => (
                    <option key={p.passengerID} value={p.passengerID}>
                      {p.firstName} {p.lastName} (ID: {p.passengerID})
                    </option>
                  ))}
                </select>
              </div>

              {/* Route Dropdown - populated from database */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Route <span className="text-red-500">*</span>
                </label>
                <select
                  name="routeCode"
                  value={form.routeCode}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
                  required
                >
                  <option value="">Select route...</option>
                  {routes.map((r) => (
                    <option key={r.routeCode} value={r.routeCode}>
                      {r.routeCode} · {r.origin} → {r.destination} ({r.ticketPrice} RWF)
                    </option>
                  ))}
                </select>
              </div>

              {/* Seat Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Seat Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="seatNumber"
                  value={form.seatNumber}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  placeholder="e.g. A1, B3, 12"
                  required
                />
              </div>

              {/* Travel Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Travel Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="travelDate"
                  value={form.travelDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  required
                />
              </div>

              {/* Payment Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="paymentStatus"
                  value={form.paymentStatus}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
                  required
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2.5 rounded-lg font-medium text-sm text-white transition ${
                  editingId
                    ? 'bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300'
                    : 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400'
                }`}
              >
                {loading ? 'Processing...' : editingId ? 'Update Booking' : 'Create Booking'}
              </button>
            </form>
          </div>
        </div>

        {/* ── Bookings Data Table ── */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4 pb-2 border-b">
              <h2 className="text-lg font-semibold text-gray-700">
                All Bookings ({bookings.length})
              </h2>
              <button onClick={fetchAllData} className="text-blue-600 hover:text-blue-800 text-sm">
                🔄 Refresh
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-3 font-medium text-gray-600">ID</th>
                    <th className="text-left p-3 font-medium text-gray-600">Passenger</th>
                    <th className="text-left p-3 font-medium text-gray-600">Route</th>
                    <th className="text-left p-3 font-medium text-gray-600">Seat</th>
                    <th className="text-left p-3 font-medium text-gray-600">Date</th>
                    <th className="text-left p-3 font-medium text-gray-600">Status</th>
                    <th className="text-left p-3 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="p-8 text-center text-gray-400">
                        No bookings found. Create one using the form.
                      </td>
                    </tr>
                  ) : (
                    bookings.map((b) => (
                      <tr key={b.bookingID} className={`border-t hover:bg-gray-50 ${editingId === b.bookingID ? 'bg-orange-50' : ''}`}>
                        <td className="p-3 text-gray-500">#{b.bookingID}</td>
                        <td className="p-3 font-medium">{b.firstName} {b.lastName}</td>
                        <td className="p-3">
                          <span className="font-mono text-blue-700 text-xs">{b.routeCode}</span>
                          <br />
                          <span className="text-gray-500 text-xs">{b.origin} → {b.destination}</span>
                        </td>
                        <td className="p-3 font-bold">{b.seatNumber}</td>
                        <td className="p-3 text-gray-600">
                          {new Date(b.travelDate).toLocaleDateString('en-RW')}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(b.paymentStatus)}`}>
                            {b.paymentStatus}
                          </span>
                        </td>
                        {/* Action Buttons: Edit and Delete */}
                        <td className="p-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(b)}
                              className="text-orange-600 hover:text-orange-800 text-xs font-medium px-2 py-1 border border-orange-300 rounded hover:bg-orange-50"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(b.bookingID)}
                              className="text-red-600 hover:text-red-800 text-xs font-medium px-2 py-1 border border-red-300 rounded hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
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

export default Bookings;
