import React from 'react';
import { Bell, Menu, Sun, Moon, Search, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

const Topbar = ({ toggleSidebar, isMobile }) => {
    const { theme, toggleTheme } = useTheme();
    const { logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getPageTitle = () => {
        switch (location.pathname) {
            case '/dashboard': return 'Overview';
            case '/dashboard/live': return 'Live Surveillance';
            case '/dashboard/students': return 'Student Directory';
            case '/dashboard/records': return 'Attendance Logs';
            case '/dashboard/settings': return 'System Settings';
            default: return 'Dashboard';
        }
    };

    return (
        <header className="h-20 px-8 flex items-center justify-between bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md sticky top-0 z-40 transition-colors duration-300 border-b border-gray-200 dark:border-dark-border">
            {/* Left: Hamburger & Title */}
            <div className="flex items-center gap-4">
                {isMobile && (
                    <button
                        onClick={toggleSidebar}
                        className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-gray-300"
                    >
                        <Menu size={24} />
                    </button>
                )}

                <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
                        {getPageTitle()}
                    </h2>
                    <p className="text-xs text-primary-600 dark:text-primary-400 font-medium hidden md:flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
                        System Operational
                    </p>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4">
                {/* Search Bar (Desktop) */}
                <div className="hidden md:flex items-center bg-gray-100 dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-full px-4 py-2 w-64 focus-within:ring-2 focus-within:ring-primary-500/50 transition-all">
                    <Search size={16} className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Quick search..."
                        className="bg-transparent border-none outline-none text-sm ml-2 w-full text-gray-700 dark:text-gray-200 placeholder:text-gray-400"
                    />
                </div>

                <div className="h-6 w-[1px] bg-gray-200 dark:bg-dark-border hidden md:block"></div>

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-gray-300 transition-colors"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                {/* Notifications */}
                <button className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 text-gray-600 dark:text-gray-300 transition-colors hidden sm:block">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-dark-bg"></span>
                </button>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 dark:text-red-400 transition-colors"
                    title="Logout"
                >
                    <LogOut size={20} />
                </button>

                {/* Profile */}
                <div className="flex items-center gap-3 pl-2 border-l border-gray-200 dark:border-dark-border ml-2">
                    <div className="flex flex-col items-end hidden md:block">
                        <span className="text-sm font-semibold text-gray-800 dark:text-white">Admin User</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Administrator</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 p-[2px] shadow-lg shadow-primary-500/20 cursor-pointer hover:scale-105 transition-transform">
                        <div className="w-full h-full rounded-full bg-white dark:bg-dark-card flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold">
                            A
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
