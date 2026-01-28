import React, { useState, useEffect } from 'react';
import { Search, Plus, Trash2, User, MoreHorizontal, Filter, X, Upload } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Add Student Form State
    const [formData, setFormData] = useState({
        name: '',
        student_id: '',
        department: '',
        file: null
    });
    const [preview, setPreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:8000/api/v1/students/');
            console.log("API Response:", res);
            if (res.data) {
                console.log("Students Data:", res.data);
                setStudents(res.data.results || res.data);
            }
        } catch (e) {
            console.error("Failed to fetch students", e);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, file }));
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        const data = new FormData();
        data.append('name', formData.name);
        data.append('student_id', formData.student_id);
        data.append('department', formData.department);
        if (formData.file) {
            data.append('file', formData.file);
        }

        try {
            await axios.post('http://localhost:8000/api/v1/students/', data);
            setIsAddModalOpen(false);
            setFormData({ name: '', student_id: '', department: '', file: null });
            setPreview(null);
            fetchStudents(); // Refresh list
        } catch (error) {
            console.error(error);
            const message = error.response?.data?.detail || 'Failed to add student';
            alert(message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (studentId) => {
        if (!window.confirm("Are you sure you want to delete this student?")) return;

        try {
            await axios.delete(`http://localhost:8000/api/v1/students/${studentId}`);
            fetchStudents(); // Refresh list
        } catch (error) {
            console.error("Failed to delete student", error);
            alert("Failed to delete student");
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0c0c1d] p-4 rounded-2xl border border-white/5 shadow-xl">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, ID, or dept..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/5 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-gray-600"
                    />
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all w-full md:w-auto"
                    >
                        <Plus size={18} />
                        <span className="font-semibold">Add Student</span>
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-[#0c0c1d] rounded-2xl shadow-xl border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-black/40 text-gray-400 font-semibold text-sm uppercase tracking-wider">
                            <tr>
                                <th className="px-8 py-5">Student Profile</th>
                                <th className="px-6 py-5">Student ID</th>
                                <th className="px-6 py-5">Department</th>
                                <th className="px-6 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody
                            className="divide-y divide-white/5"
                        >
                            {students.map((student) => (
                                <tr
                                    key={student.id}
                                    className="group hover:bg-white/5 transition-colors"
                                >
                                    <td className="px-8 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-br from-cyan-500/50 to-purple-500/50">
                                                <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                                                    {student.image_path ? (
                                                        <img src={`http://localhost:8000/${student.image_path.replace(/\\/g, '/')}`} alt={student.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <User size={24} className="text-gray-500" />
                                                    )}
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white">{student.name}</h4>
                                                <span className="text-xs text-gray-500">Registered</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-sm text-white bg-cyan-900/10 px-2 py-1 rounded border border-cyan-500/20">
                                            {student.student_id}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-white font-medium">
                                        {student.department}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => handleDelete(student.student_id)}
                                            className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {students.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="4" className="text-center py-10 text-gray-500">
                                        No students found. Add one to get started.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Student Modal */}
            <AnimatePresence>
                {isAddModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            onClick={() => setIsAddModalOpen(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#0c0c1d] w-full max-w-lg rounded-3xl border border-white/10 shadow-2xl relative z-10 overflow-hidden"
                        >
                            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                                <h3 className="text-xl font-bold text-white">Register New Student</h3>
                                <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-white">
                                    <X />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                                            placeholder="e.g. John Doe"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-400 mb-1">Student ID</label>
                                            <input
                                                type="text"
                                                name="student_id"
                                                required
                                                value={formData.student_id}
                                                onChange={handleInputChange}
                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                                                placeholder="e.g. CS-101"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-400 mb-1">Department</label>
                                            <input
                                                type="text"
                                                name="department"
                                                required
                                                value={formData.department}
                                                onChange={handleInputChange}
                                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                                                placeholder="e.g. CS"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Reference Photo</label>
                                        <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:bg-white/5 transition cursor-pointer relative group">
                                            <input
                                                type="file"
                                                onChange={handleFileChange}
                                                required
                                                accept="image/*"
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            />
                                            {preview ? (
                                                <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-cyan-500">
                                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                                </div>
                                            ) : (
                                                <div className="text-gray-500 group-hover:text-cyan-400 transition-colors">
                                                    <Upload className="w-10 h-10 mx-auto mb-2" />
                                                    <p className="text-sm">Click to upload photo</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all disabled:opacity-50"
                                >
                                    {submitting ? 'Registering...' : 'Register Student'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default StudentList;
