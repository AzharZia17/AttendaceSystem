import React from 'react';
import { Users, UserCheck, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, trend, gradient, icon }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="relative overflow-hidden bg-white dark:bg-dark-card p-6 rounded-3xl shadow-lg border border-gray-100 dark:border-dark-border group transition-colors duration-300"
    >
        <div className={`absolute top-0 right-0 p-4 rounded-bl-3xl bg-gradient-to-br ${gradient} shadow-lg opacity-10 group-hover:opacity-20 transition-all duration-500`}>
            {icon}
        </div>

        <div className="relative z-10">
            <p className="text-gray-500 dark:text-dark-muted text-sm font-semibold uppercase tracking-wider">{title}</p>
            <h3 className="text-4xl font-black mt-2 text-gray-800 dark:text-white tracking-tight">{value}</h3>
            <p className="text-sm font-medium text-emerald-500 mt-3 flex items-center gap-2">
                <span className="bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-100 dark:border-emerald-500/20">{trend}</span>
            </p>
        </div>
    </motion.div>
);

const DashboardOverview = () => {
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
                    trend="+12% vs last month"
                    gradient="from-primary-500 to-secondary-500"
                    icon={<Users className="w-8 h-8 text-primary-600 dark:text-primary-400" />}
                />
                <StatCard
                    title="Present Today"
                    value="856"
                    trend="+5% Daily Avg"
                    gradient="from-emerald-400 to-teal-500"
                    icon={<UserCheck className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />}
                />
                <StatCard
                    title="System Status"
                    value="Active"
                    trend="99.9% Uptime"
                    gradient="from-blue-400 to-indigo-500"
                    icon={<Camera className="w-8 h-8 text-blue-600 dark:text-blue-400" />}
                />
            </motion.div>

            {/* Chart / Activity Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-dark-card rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-dark-border relative overflow-hidden transition-colors duration-300"
            >
                <h3 className="text-xl font-bold mb-8 text-gray-800 dark:text-white flex items-center gap-2">
                    <span className="w-1 h-6 bg-primary-500 rounded-full"></span>
                    Weekly Attendance Trends
                </h3>

                <div className="h-64 flex items-end justify-between gap-4">
                    {[65, 85, 45, 95, 75, 55, 80].map((h, i) => (
                        <div key={i} className="w-full flex flex-col items-center gap-2 group relative">
                            <div className="w-full bg-gray-100 dark:bg-dark-bg rounded-t-xl h-full overflow-hidden relative">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 1.5, delay: i * 0.1, type: "spring" }}
                                    className="absolute bottom-0 w-full bg-gradient-to-t from-primary-600 to-primary-400 dark:from-primary-700 dark:to-primary-500 group-hover:from-secondary-500 group-hover:to-secondary-300 transition-all rounded-t-xl"
                                >
                                    <div className="absolute top-0 left-0 w-full h-[2px] bg-white/30"></div>
                                </motion.div>
                            </div>
                            <span className="text-xs text-gray-400 font-medium group-hover:text-primary-500 transition-colors">
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                            </span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default DashboardOverview;
