import React, { useState, useEffect } from 'react';
import { Calendar, Download, Filter, Search, CheckCircle, AlertOctagon } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const AttendanceRecords = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        fetchRecords();
    }, [filterDate]);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:8000/api/v1/attendance/');
            if (res.data) {
                // Client-side filter for demo since backend filter param isn't implemented yet
                const filtered = res.data.filter(r => r.date === filterDate);
                setRecords(filtered);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = () => {
        if (records.length === 0) {
            alert("No records to export!");
            return;
        }

        // Simple CSV generation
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

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Quick Stats based on filtered data */}
                <div className="bg-[#0c0c1d] border border-white/5 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition"><CheckCircle className="w-16 h-16 text-emerald-500" /></div>
                    <p className="text-gray-400 font-medium mb-1">Present Today</p>
                    <h3 className="text-3xl font-bold text-white">{records.filter(r => r.status === 'Present').length}</h3>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end gap-4 bg-[#0c0c1d] p-6 rounded-2xl border border-white/5">
                <div className="w-full md:w-auto flex-1">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Calendar className="text-cyan-400" />
                        Attendance Log
                    </h2>
                    <p className="text-sm text-gray-500">View and export daily check-ins.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto items-center">
                    <div className="relative">
                        <input
                            type="date"
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="bg-black/40 border border-white/10 text-white rounded-lg px-4 py-2 focus:border-cyan-500 outline-none"
                        />
                    </div>
                    <button
                        onClick={handleExport}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition border border-white/5"
                    >
                        <Download size={18} />
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>

            <div className="bg-[#0c0c1d] rounded-2xl shadow-sm border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-black/40 text-gray-400 font-semibold text-sm uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Time</th>
                                <th className="px-6 py-4">Student ID</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Confidence</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {records.length > 0 ? records.map((record) => (
                                <tr key={record.id} className="hover:bg-white/5 transition">
                                    <td className="px-6 py-4 font-mono text-cyan-300">
                                        {record.time}
                                    </td>
                                    <td className="px-6 py-4 text-white font-medium">
                                        {record.student_id ? record.student_id : `Student #${record.student_id}`}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                            {record.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-400">
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${record.confidence_score > 0.9 ? 'bg-green-500' : 'bg-yellow-500'}`}
                                                    style={{ width: `${record.confidence_score * 100}%` }}
                                                ></div>
                                            </div>
                                            <span>{(record.confidence_score * 100).toFixed(0)}%</span>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="text-center py-12 text-gray-500">
                                        No records found for {filterDate}.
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
