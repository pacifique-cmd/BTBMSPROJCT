// ============================================================
// FILE: src/pages/Reports.js
// PURPOSE: Monthly passenger booking report generation
// Report format (per exam spec):
//   FirstName, LastName, Route, seatNumber, travelDate,
//   ticketPrice, paymentStatus
// Also shows daily revenue and summary stats
// ============================================================

import React, { useState, useEffect } from 'react';
import { reportAPI } from '../services/api';

const Reports = () => {
  // Month filter for the report (format: YYYY-MM)
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)  // Default to current month
  );
  const [reportData, setReportData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  /**
   * fetchReport - Loads monthly report data from backend
   */
  const fetchReport = async () => {
    setLoading(true);
    try {
      const response = await reportAPI.getMonthly(selectedMonth);
      setReportData(response.data.data);
      setSummary(response.data.summary);
    } catch (error) {
      console.error('Report fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch when month changes
  useEffect(() => {
    fetchReport();
  }, [selectedMonth]);

  /**
   * handlePrint - Triggers the browser's print dialog
   * Print styles hide nav and show only the report
   */
  const handlePrint = () => {
    window.print();
  };

  // Status badge styling
  const getStatusStyle = (status) => {
    const styles = {
      'Paid': 'text-green-700 bg-green-100',
      'Pending': 'text-yellow-700 bg-yellow-100',
      'Cancelled': 'text-red-700 bg-red-100'
    };
    return styles[status] || 'text-gray-700 bg-gray-100';
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📊 Reports</h1>
          <p className="text-gray-500 text-sm mt-1">Monthly Passenger Booking Report</p>
        </div>
        
        {/* Controls */}
        <div className="flex items-center gap-3 no-print">
          {/* Month Picker */}
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={fetchReport}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
          >
            Generate
          </button>
          <button
            onClick={handlePrint}
            className="bg-gray-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition"
          >
            🖨️ Print
          </button>
        </div>
      </div>

      {/* ── Summary Cards ── */}
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-700">{summary.totalBookings}</p>
            <p className="text-sm text-blue-600 mt-1">Total Bookings</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-700">{summary.paidBookings}</p>
            <p className="text-sm text-green-600 mt-1">Paid</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-yellow-700">{summary.pendingBookings}</p>
            <p className="text-sm text-yellow-600 mt-1">Pending</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
            <p className="text-xl font-bold text-emerald-700">
              {summary.totalRevenue.toLocaleString()}
            </p>
            <p className="text-sm text-emerald-600 mt-1">Revenue (RWF)</p>
          </div>
        </div>
      )}

      {/* ── Monthly Booking Report Table ── */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        
        {/* Report Title (shows on print) */}
        <div className="mb-4 border-b pb-3">
          <h2 className="text-lg font-bold text-gray-800">
            Kigali Express Bus — Monthly Passenger Booking Report
          </h2>
          <p className="text-sm text-gray-500">
            Period: {selectedMonth} | Generated: {new Date().toLocaleDateString('en-RW')}
          </p>
        </div>

        {loading ? (
          // Loading skeleton
          <div className="space-y-2">
            {[1,2,3].map(i => (
              <div key={i} className="h-10 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            {/* 
              REPORT TABLE - Contains exact columns specified in exam:
              firstName, lastName, Route, seatNumber, travelDate, ticketPrice, paymentStatus
            */}
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-700 text-white">
                  <th className="text-left p-3 font-medium">#</th>
                  <th className="text-left p-3 font-medium">First Name</th>
                  <th className="text-left p-3 font-medium">Last Name</th>
                  <th className="text-left p-3 font-medium">Route</th>
                  <th className="text-left p-3 font-medium">Seat No.</th>
                  <th className="text-left p-3 font-medium">Travel Date</th>
                  <th className="text-left p-3 font-medium">Ticket Price (RWF)</th>
                  <th className="text-left p-3 font-medium">Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {reportData.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-8 text-center text-gray-400">
                      No bookings found for {selectedMonth}.
                      Try a different month or create some bookings first.
                    </td>
                  </tr>
                ) : (
                  reportData.map((row, index) => (
                    <tr key={index} className={`border-t ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="p-3 text-gray-500">{index + 1}</td>
                      <td className="p-3 font-medium">{row.firstName}</td>
                      <td className="p-3">{row.lastName}</td>
                      <td className="p-3 text-blue-700 font-mono text-xs">{row.Route}</td>
                      <td className="p-3 font-bold">{row.seatNumber}</td>
                      <td className="p-3">
                        {new Date(row.travelDate).toLocaleDateString('en-RW')}
                      </td>
                      <td className="p-3 font-medium text-green-700">
                        {parseFloat(row.ticketPrice).toLocaleString()}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(row.paymentStatus)}`}>
                          {row.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              {/* Report Footer with Totals */}
              {reportData.length > 0 && summary && (
                <tfoot>
                  <tr className="bg-gray-100 border-t-2 border-gray-300 font-semibold">
                    <td colSpan="6" className="p-3 text-right text-gray-700">
                      Total Revenue (Paid bookings only):
                    </td>
                    <td className="p-3 text-green-700 font-bold">
                      {summary.totalRevenue.toLocaleString()} RWF
                    </td>
                    <td className="p-3"></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        )}
      </div>

      {/* Company footer on the report */}
      <div className="mt-4 text-center text-xs text-gray-400 no-print">
        Kigali Express Bus Company · Nyarugenge District, Kigali City, Rwanda · BTBMS v1.0
      </div>
    </div>
  );
};

export default Reports;
