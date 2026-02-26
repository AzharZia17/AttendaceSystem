import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, UserCheck, Settings, LogOut, Camera, Sun, Moon, ChevronRight, Bell, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
// Subcomponents
import LiveAttendance from '../components/LiveAttendance';
import StudentList from '../components/StudentList';
import AttendanceRecords from '../components/AttendanceRecords';

const DashboardStats = () => {
    const [weeklyData, setWeeklyData] = useState([]);

    const fetchWeeklyTrends = async () => {
        try {
            const response = await api.get('/attendance/weekly-trends');
            setWeeklyData(response.data);
        } catch (error) {
            console.error('Failed to fetch weekly trends:', error);
        }
    };

    useEffect(() => {
        fetchWeeklyTrends();
        // Poll every 10 seconds for real-time updates
        const intervalId = setInterval(fetchWeeklyTrends, 10000);
        return () => clearInterval(intervalId);
    }, []);

    // Provide default shape if API request is pending
    const dataToRender = weeklyData.length > 0 ? weeklyData : [
        { day: 'Mon', count: 0 }, { day: 'Tue', count: 0 }, { day: 'Wed', count: 0 },
        { day: 'Thu', count: 0 }, { day: 'Fri', count: 0 }, { day: 'Sat', count: 0 }, { day: 'Sun', count: 0 }
    ];

    // Find max value to scale heights up to 100% properly (fallback to 10 if all counts are 0 to avoid Infinity/0)
    const maxCount = Math.max(...dataToRender.map(d => d.count), 10);

    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                <StatCard
                    title="Total Students"
                    value="1,234"
                    trend="+12%"
                    gradient="from-cyan-500 to-blue-500"
                    icon={<Users className="w-8 h-8 text-white" />}
                />
                <StatCard
                    title="Present Today"
                    value="856"
                    trend="+5%"
                    gradient="from-violet-500 to-purple-500"
                    icon={<UserCheck className="w-8 h-8 text-white" />}
                />
                <StatCard
                    title="System Status"
                    value="Active"
                    trend="99.9% Uptime"
                    gradient="from-emerald-400 to-teal-500"
                    icon={<Camera className="w-8 h-8 text-white" />}
                />
            </motion.div>

            {/* Chart / Activity Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#0c0c1d] rounded-3xl p-8 shadow-2xl border border-white/5 relative overflow-hidden"
            >
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

                <h3 className="text-xl font-bold mb-8 text-white flex items-center gap-2">
                    <span className="w-1 h-6 bg-cyan-400 rounded-full"></span>
                    Weekly Traffic
                </h3>

                <div className="h-64 flex items-end justify-between gap-4">
                    {dataToRender.map((item, i) => {
                        const heightPercentage = Math.min(100, Math.max(5, (item.count / maxCount) * 100)); // Minimum 5% height to show the bar
                        return (
                            <div key={i} className="w-full flex flex-col items-center gap-2 group relative">
                                <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black text-xs font-bold py-1 px-2 rounded">
                                    {item.count}
                                </div>
                                <div className="w-full bg-white/5 rounded-t-xl h-full overflow-hidden relative backdrop-blur-sm">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${heightPercentage}%` }}
                                        transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
                                        className="absolute bottom-0 w-full bg-gradient-to-t from-cyan-600/80 to-blue-400/80 group-hover:from-cyan-400 group-hover:to-blue-300 transition-all rounded-t-xl"
                                    >
                                        <div className="absolute top-0 left-0 w-full h-[2px] bg-white/50 shadow-[0_0_10px_white]"></div>
                                    </motion.div>
                                </div>
                                <span className="text-xs text-gray-500 font-medium group-hover:text-cyan-400 transition-colors">{item.day}</span>
                            </div>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
};

const StatCard = ({ title, value, trend, gradient, icon }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="relative overflow-hidden bg-[#0c0c1d] p-6 rounded-3xl shadow-xl border border-white/5 group"
    >
        <div className={`absolute top-0 right-0 p-4 rounded-bl-3xl bg-gradient-to-br ${gradient} shadow-lg opacity-20 group-hover:opacity-100 transition-all duration-500`}>
            {icon}
        </div>

        {/* Hover Gradient Border */}
        <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-3xl transition-colors pointer-events-none"></div>

        <div className="relative z-10">
            <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">{title}</p>
            <h3 className="text-4xl font-black mt-2 text-white tracking-tight">{value}</h3>
            <p className="text-sm font-medium text-emerald-400 mt-3 flex items-center gap-2">
                <span className="bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">{trend}</span>
            </p>
        </div>
    </motion.div>
)

const Dashboard = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { path: '/dashboard', label: 'Overview', icon: <LayoutDashboard size={20} /> },
        { path: '/dashboard/live', label: 'Live Attendance', icon: <Camera size={20} /> },
        { path: '/dashboard/students', label: 'Students', icon: <Users size={20} /> },
        { path: '/dashboard/records', label: 'Records', icon: <UserCheck size={20} /> },
    ];

    return (
        <div className="min-h-screen bg-[#050511] text-white flex overflow-hidden font-sans selection:bg-cyan-500/30">
            {/* Background Ambience */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute bottom-[-20%] left-[-10%] w-[40vw] h-[40vw] bg-violet-900/10 rounded-full blur-[120px]"></div>
                <div className="absolute top-[-20%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-900/10 rounded-full blur-[120px]"></div>
            </div>

            {/* Sidebar */}
            <motion.aside
                initial={{ width: 280 }}
                animate={{ width: isSidebarOpen ? 280 : 88 }}
                className="bg-[#0c0c1d]/80 backdrop-blur-xl border-r border-white/5 h-screen sticky top-0 flex flex-col z-20 shadow-2xl transition-all duration-300"
            >
                <div className="p-6 flex items-center justify-between">
                    <div className={`flex items-center gap-3 overflow-hidden ${!isSidebarOpen && 'justify-center w-full'}`}>
                        <div className="min-w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/20">
                            <Camera size={20} />
                        </div>
                        {isSidebarOpen && <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 whitespace-nowrap">FaceAttend</span>}
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="block"
                        >
                            <div className={`relative flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group overflow-hidden
                                ${location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/dashboard/')
                                    ? 'bg-white/10 text-white shadow-lg border border-white/5'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                <div className={`z-10 transition-colors ${location.pathname === item.path ? 'text-cyan-400' : 'group-hover:text-cyan-400'}`}>{item.icon}</div>
                                {isSidebarOpen && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="z-10 font-medium tracking-wide">{item.label}</motion.span>}

                                {location.pathname === item.path && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400 rounded-r-full"></div>
                                )}
                            </div>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-gray-500 hover:text-white transition mb-4"
                    >
                        <ChevronRight className={`transition-transform duration-300 ${isSidebarOpen ? "rotate-180" : ""}`} />
                    </button>

                    <button
                        onClick={handleLogout}
                        className={`flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full rounded-xl transition font-medium border border-transparent hover:border-red-500/20 ${!isSidebarOpen && 'justify-center'}`}
                    >
                        <LogOut size={20} />
                        {isSidebarOpen && "Logout"}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
                {/* Topbar */}
                <header className="h-24 flex items-center justify-between px-8 pt-4 pb-2">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tight">
                            {location.pathname === '/dashboard/live' ? 'Live Surveillance' :
                                location.pathname === '/dashboard/students' ? 'Student Directory' :
                                    location.pathname === '/dashboard/records' ? 'Attendance Logs' :
                                        'Command Center'}
                        </h2>
                        <p className="text-sm text-gray-400 mt-1 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            System Operational
                        </p>
                    </div>

                    <div className="flex items-center gap-6 bg-[#0c0c1d]/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/5">
                        <button className="relative p-2 rounded-full hover:bg-white/5 transition text-gray-400 hover:text-white">
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full shadow-[0_0_8px_red]"></span>
                        </button>

                        <div className="h-6 w-[1px] bg-white/10"></div>

                        <div className="flex items-center gap-3 pl-2">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-[2px] shadow-lg shadow-cyan-500/20">
                                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                                    <span className="font-bold text-white">A</span>
                                </div>
                            </div>
                            <div className="hidden md:block text-sm">
                                <p className="font-semibold text-white">Admin</p>
                                <p className="text-xs text-gray-500">Super User</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Routes>
                                <Route path="/" element={<DashboardStats />} />
                                <Route path="/live" element={<LiveAttendance />} />
                                <Route path="/students" element={<StudentList />} />
                                <Route path="/records" element={<AttendanceRecords />} />
                            </Routes>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
