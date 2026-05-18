// ============================================================
// FILE: src/pages/Dashboard.js
// PURPOSE: Main dashboard showing overview statistics
// Displayed after login as the home page
// ============================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { passengerAPI, bookingAPI, routeAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  // State for statistics cards
  const [stats, setStats] = useState({
    passengers: 0,
    bookings: 0,
    routes: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);

  // Fetch counts from backend to display on dashboard
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [passengers, bookings, routes] = await Promise.all([
          passengerAPI.getAll(),
          bookingAPI.getAll(),
          routeAPI.getAll()
        ]);

        // Calculate total revenue from paid bookings
        const paidBookings = bookings.data.data.filter(b => b.paymentStatus === 'Paid');
        const revenue = paidBookings.reduce((sum, b) => sum + parseFloat(b.ticketPrice || 0), 0);

        setStats({
          passengers: passengers.data.data.length,
          bookings: bookings.data.data.length,
          routes: routes.data.data.length,
          revenue
        });
      } catch (error) {
        console.error('Dashboard fetch error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Statistic card definitions
  const statCards = [
    { label: 'Total Passengers', value: stats.passengers, icon: '👥', color: 'bg-blue-500', link: '/passengers' },
    { label: 'Total Bookings', value: stats.bookings, icon: '🎫', color: 'bg-green-500', link: '/bookings' },
    { label: 'Active Routes', value: stats.routes, icon: '🗺️', color: 'bg-purple-500', link: '/routes' },
    { label: 'Total Revenue (RWF)', value: stats.revenue.toLocaleString(), icon: '💰', color: 'bg-orange-500', link: '/reports' },
  ];

  // Quick action buttons
  const quickActions = [
    { label: 'Add New Passenger', icon: '➕', path: '/passengers', color: 'bg-blue-600' },
    { label: 'Create Booking', icon: '🎫', path: '/bookings', color: 'bg-green-600' },
    { label: 'View Reports', icon: '📊', path: '/reports', color: 'bg-purple-600' },
    { label: 'Manage Routes', icon: '🗺️', path: '/routes', color: 'bg-orange-600' },
  ];

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome back, {user?.username}! 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Kigali Express Bus · Bus Transport Booking Management System
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, index) => (
          <Link to={card.link} key={index}>
            <div className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition cursor-pointer border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{card.label}</p>
                  {loading ? (
                    <div className="h-8 w-16 bg-gray-200 rounded animate-pulse mt-1" />
                  ) : (
                    <p className="text-2xl font-bold text-gray-800 mt-1">{card.value}</p>
                  )}
                </div>
                <div className={`${card.color} text-white w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
                  {card.icon}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.path}
              className={`${action.color} text-white rounded-xl p-4 text-center hover:opacity-90 transition`}
            >
              <div className="text-2xl mb-1">{action.icon}</div>
              <p className="text-sm font-medium">{action.label}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Route Information Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Available Routes</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-3 font-medium text-gray-600 rounded-l">Route Code</th>
                <th className="text-left p-3 font-medium text-gray-600">Origin</th>
                <th className="text-left p-3 font-medium text-gray-600">Destination</th>
                <th className="text-left p-3 font-medium text-gray-600">Ticket Price (RWF)</th>
                <th className="text-left p-3 font-medium text-gray-600 rounded-r">Service Tax (RWF)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { code: 'KGL-MSZ', from: 'Kigali', to: 'Musanze', price: '3,000', tax: '200' },
                { code: 'KGL-HUY', from: 'Kigali', to: 'Huye', price: '2,500', tax: '150' },
                { code: 'KGL-RBV', from: 'Kigali', to: 'Rubavu', price: '4,000', tax: '300' },
                { code: 'KGL-RWM', from: 'Kigali', to: 'Rwamagana', price: '1,500', tax: '100' },
              ].map((route, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-mono font-medium text-blue-700">{route.code}</td>
                  <td className="p-3">{route.from}</td>
                  <td className="p-3">{route.to}</td>
                  <td className="p-3 font-medium text-green-700">{route.price}</td>
                  <td className="p-3 text-gray-500">{route.tax}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
