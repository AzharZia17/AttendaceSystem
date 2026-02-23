import React, { useState, useEffect } from 'react';
import { Calendar, Download, Filter, Search, CheckCircle, AlertTriangle, FileText, Clock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const AttendanceRecords = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchRecords();
    }, [filterDate]);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            setError(null);
            // Simulating API call for now if endpoint fails, or use actual endpoint
            // const res = await axios.get('http://localhost:8000/api/v1/attendance/'); 
            // Mock data for demonstration if API is not ready, or remove if API is reliable
            // For now, let's try to hit the API, if it fails, we show error.

            const res = await axios.get('http://localhost:8000/api/v1/attendance/');
            if (res.data) {
                // Client-side filter
                const filtered = res.data.filter(r => r.date === filterDate);
                setRecords(filtered);
            }
        } catch (e) {
            console.error("Error fetching records:", e);
            setError("Failed to load attendance records.");
            setRecords([]);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = () => {
        if (records.length === 0) {
            return;
        }

        const headers = ["ID", "Student ID", "Date", "Time", "Status", "Confidence"];
        const rows = records.map(r => [r.id, r.student_id, r.date, r.time, r.status, r.confidence_score]);

        let csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `attendance_${filterDate}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Calculate stats
    const presentCount = records.filter(r => r.status === 'Present').length;
    // const absentCount = records.filter(r => r.status === 'Absent').length; // If we had absent records

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 bg-white dark:bg-dark-card p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-dark-border">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <FileText className="text-primary-600 dark:text-primary-400" />
                        Attendance Log
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        View and manage daily attendance records.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            type="date"
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all text-sm"
                        />
                    </div>
                    <button
                        onClick={handleExport}
                        disabled={records.length === 0}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gray-200 dark:shadow-none text-sm"
                    >
                        <Download size={18} />
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-dark-card p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-dark-border flex items-center gap-4">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/20 rounded-xl text-emerald-600 dark:text-emerald-400">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Present</p>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{presentCount}</h3>
                    </div>
                </div>
                {/* Add more stats here if available from backend */}
            </div>

            {/* Table Section */}
            <div className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-200 dark:border-dark-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 dark:bg-black/20 border-b border-gray-100 dark:border-dark-border">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Student ID</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Confidence</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                            {loading ? (
                                [...Array(5)].map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td className="px-6 py-4"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div></td>
                                        <td className="px-6 py-4"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32"></div></td>
                                        <td className="px-6 py-4"><div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div></td>
                                        <td className="px-6 py-4"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div></td>
                                    </tr>
                                ))
                            ) : records.length > 0 ? (
                                records.map((record) => (
                                    <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition duration-150">
                                        <td className="px-6 py-4 text-sm font-mono text-gray-600 dark:text-gray-400 flex items-center gap-2">
                                            <Clock size={14} className="text-gray-400" />
                                            {record.time}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 text-xs font-bold">
                                                    <User size={14} />
                                                </div>
                                                <span className="font-medium text-gray-900 dark:text-white text-sm">
                                                    {record.student_id || `ID #${record.student_id}`}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${record.status === 'Present'
                                                    ? 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20'
                                                    : 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/20'
                                                }`}>
                                                {record.status === 'Present' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                                                {record.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${record.confidence_score > 0.9 ? 'bg-emerald-500' : 'bg-yellow-500'}`}
                                                        style={{ width: `${record.confidence_score * 100}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-xs font-mono font-medium text-gray-600 dark:text-gray-400">
                                                    {(record.confidence_score * 100).toFixed(0)}%
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="py-20 text-center">
                                        <div className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
                                            <div className="w-16 h-16 bg-gray-100 dark:bg-dark-bg rounded-full flex items-center justify-center mb-4">
                                                <FileText size={32} strokeWidth={1.5} />
                                            </div>
                                            <p className="text-lg font-semibold text-gray-900 dark:text-white">No records found</p>
                                            <p className="text-sm max-w-sm mt-1">
                                                No attendance records found for <span className="font-medium text-gray-900 dark:text-white">{filterDate}</span>. Try selecting a different date.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AttendanceRecords;
