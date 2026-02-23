import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, UserCheck, Settings, LogOut, Camera, ChevronRight, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, setIsOpen, isMobile, text }) => {
    const navigate = useNavigate();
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
        { path: '/dashboard/settings', label: 'Settings', icon: <Settings size={20} /> },
    ];

    const sidebarVariants = {
        open: { width: 280, x: 0 },
        collapsed: { width: 88, x: 0 },
        mobileOpen: { width: 280, x: 0, position: 'fixed', zIndex: 50 },
        mobileClosed: { width: 280, x: '-100%', position: 'fixed', zIndex: 50 },
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isMobile && isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <motion.aside
                initial={false}
                animate={isMobile ? (isOpen ? "mobileOpen" : "mobileClosed") : (isOpen ? "open" : "collapsed")}
                variants={sidebarVariants}
                className="bg-white dark:bg-dark-card border-r border-gray-200 dark:border-dark-border h-screen sticky top-0 flex flex-col z-50 shadow-xl transition-colors duration-300"
            >
                {/* Header */}
                <div className="p-6 flex items-center justify-between h-20">
                    <div className={`flex items-center gap-3 overflow-hidden ${!isOpen && !isMobile && 'justify-center w-full'}`}>
                        <div className="min-w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/20">
                            <Camera size={20} />
                        </div>
                        {(isOpen || isMobile) && (
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-400 dark:to-primary-200 whitespace-nowrap">
                                FaceAttend
                            </span>
                        )}
                    </div>
                    {isMobile && (
                        <button onClick={() => setIsOpen(false)} className="p-2 text-gray-500 hover:text-red-500 transition">
                            <X size={24} />
                        </button>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2 mt-2 overflow-y-auto scrollbar-hide">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/dashboard'} // Only exact match for dashboard home
                            className={({ isActive }) => `
                                relative flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group overflow-hidden
                                ${isActive
                                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-sm border border-primary-100 dark:border-primary-800'
                                    : 'text-gray-500 dark:text-dark-muted hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                                }
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <div className={`z-10 transition-colors duration-200 ${isActive ? 'text-primary-600 dark:text-primary-400' : 'group-hover:text-primary-600 dark:group-hover:text-primary-400'}`}>
                                        {item.icon}
                                    </div>
                                    {(isOpen || isMobile) && (
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="z-10 font-medium tracking-wide whitespace-nowrap"
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                    {isActive && (
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-primary-500 rounded-r-full"></div>
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Footer / Toggle */}
                <div className="p-4 border-t border-gray-200 dark:border-dark-border">
                    {!isMobile && (
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition mb-4"
                        >
                            <ChevronRight className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                    )}

                    <button
                        onClick={handleLogout}
                        className={`flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 w-full rounded-xl transition font-medium border border-transparent hover:border-red-200 dark:hover:border-red-800 ${!isOpen && !isMobile && 'justify-center'}`}
                    >
                        <LogOut size={20} />
                        {(isOpen || isMobile) && "Logout"}
                    </button>
                </div>
            </motion.aside>
        </>
    );
};

export default Sidebar;
