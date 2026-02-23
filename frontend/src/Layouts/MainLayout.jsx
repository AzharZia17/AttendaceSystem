import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { ThemeProvider } from '../context/ThemeContext';

const MainLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setIsMobile(true);
                setSidebarOpen(false);
            } else {
                setIsMobile(false);
                setSidebarOpen(true);
            }
        };

        // Initial check
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

    return (
        <ThemeProvider>
            <div className="flex min-h-screen bg-gray-50 dark:bg-dark-bg transition-colors duration-300 font-sans">
                <Sidebar
                    isOpen={isSidebarOpen}
                    setIsOpen={setSidebarOpen}
                    isMobile={isMobile}
                />

                <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
                    <Topbar toggleSidebar={toggleSidebar} isMobile={isMobile} />

                    <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
                        <div className="max-w-7xl mx-auto space-y-6">
                            <Outlet />
                        </div>
                    </main>
                </div>
            </div>
        </ThemeProvider>
    );
};

export default MainLayout;
