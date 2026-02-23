import React, { useState } from 'react';
import { Settings as SettingsIcon, Camera, Bell, Shield, Server, Save, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('camera');

    const tabs = [
        { id: 'camera', label: 'Camera Config', icon: <Camera size={18} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
        { id: 'security', label: 'Security', icon: <Shield size={18} /> },
        { id: 'api', label: 'API Connection', icon: <Server size={18} /> },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'camera':
                return <CameraSettings />;
            case 'notifications':
                return <NotificationSettings />;
            case 'security':
                return <SecuritySettings />;
            case 'api':
                return <APISettings />;
            default:
                return <CameraSettings />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Sidebar Navigation for Settings */}
                <div className="w-full md:w-64 space-y-2">
                    <div className="bg-white dark:bg-dark-card p-4 rounded-2xl shadow-sm border border-gray-200 dark:border-dark-border mb-4">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                            <SettingsIcon className="text-primary-500" size={20} />
                            Settings
                        </h3>
                    </div>
                    <nav className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-200 dark:border-dark-border p-2 space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === tab.id
                                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 shadow-sm'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                                    }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Main Content Area */}
                <div className="flex-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-200 dark:border-dark-border p-6 md:p-8"
                        >
                            {renderContent()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

// Subcomponents for tabs
const SectionHeader = ({ title, description }) => (
    <div className="mb-6 border-b border-gray-100 dark:border-dark-border pb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </div>
);

const CameraSettings = () => (
    <div>
        <SectionHeader title="Camera Configuration" description="Manage video input sources and detection sensitivity." />
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Default Camera</label>
                    <select className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all">
                        <option>Facetime HD Camera</option>
                        <option>External USB Camera</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Resolution</label>
                    <select className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all">
                        <option>1080p (Full HD)</option>
                        <option>720p (HD)</option>
                        <option>480p (SD)</option>
                    </select>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 dark:text-white">Detection Sensitivity</h4>
                <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-xl border border-gray-200 dark:border-dark-border space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Match Confidence Threshold</span>
                        <span className="text-sm font-bold text-primary-600 dark:text-primary-400">85%</span>
                    </div>
                    <input type="range" className="w-full accent-primary-500" />
                </div>
            </div>

            <div className="flex items-center justify-between pt-4">
                <label className="flex items-center gap-3 cursor-pointer">
                    <div className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors bg-primary-500">
                        <span className="translate-x-6 inline-block w-4 h-4 transform bg-white rounded-full transition-transform" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Enable Live Preview</span>
                </label>
                <button className="text-primary-600 dark:text-primary-400 text-sm font-semibold hover:underline">Test Camera</button>
            </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-dark-border flex justify-end gap-3">
            <button className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-dark-bg transition">Reset</button>
            <button className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2">
                <Save size={18} /> Save Changes
            </button>
        </div>
    </div>
);

const NotificationSettings = () => (
    <div>
        <SectionHeader title="Parent Notifications" description="Configure alerts sent to parents/guardians." />
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-gray-50 dark:bg-dark-bg p-4 rounded-xl border border-gray-200 dark:border-dark-border">
                <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">SMS Alerts</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Send instant SMS for attendance events</p>
                </div>
                <div className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors bg-primary-500 cursor-pointer">
                    <span className="translate-x-6 inline-block w-4 h-4 transform bg-white rounded-full transition-transform" />
                </div>
            </div>
            <div className="flex justify-between items-center bg-gray-50 dark:bg-dark-bg p-4 rounded-xl border border-gray-200 dark:border-dark-border">
                <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Email Reports</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Send weekly attendance summaries</p>
                </div>
                <div className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors bg-gray-300 dark:bg-gray-600 cursor-pointer">
                    <span className="translate-x-1 inline-block w-4 h-4 transform bg-white rounded-full transition-transform" />
                </div>
            </div>

            <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Notify when student is:</h4>
                <div className="space-y-2">
                    {['Present', 'Absent', 'Late Arrival'].map((status) => (
                        <label key={status} className="flex items-center gap-3">
                            <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500" defaultChecked />
                            <span className="text-sm text-gray-700 dark:text-gray-300">{status}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-dark-border flex justify-end gap-3">
            <button className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2">
                <Save size={18} /> Save Settings
            </button>
        </div>
    </div>
);

const SecuritySettings = () => (
    <div>
        <SectionHeader title="Security & Access" description="Manage admin credentials and system security." />
        <div className="space-y-6 max-w-lg">
            <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Change Password</h4>
                <input
                    type="password"
                    placeholder="Current Password"
                    className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-gray-400"
                />
                <input
                    type="password"
                    placeholder="New Password"
                    className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-gray-400"
                />
                <input
                    type="password"
                    placeholder="Confirm New Password"
                    className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-gray-400"
                />
            </div>

            <div className="pt-4">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">Two-Factor Authentication</h4>
                <div className="flex items-center justify-between p-4 bg-primary-50 dark:bg-primary-900/10 rounded-xl border border-primary-100 dark:border-primary-900/30">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white dark:bg-dark-bg rounded-lg text-primary-600">
                            <Shield size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-900 dark:text-white">2FA Disabled</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Add an extra layer of security</p>
                        </div>
                    </div>
                    <button className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline">Enable</button>
                </div>
            </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-dark-border flex justify-end gap-3">
            <button className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2">
                <Save size={18} /> Update credentials
            </button>
        </div>
    </div>
);

const APISettings = () => (
    <div>
        <SectionHeader title="API Configuration" description="Manage backend endpoints and keys." />
        <div className="space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Backend base URL</label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        defaultValue="http://localhost:8000/api/v1"
                        className="flex-1 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-mono text-sm"
                    />
                    <button className="px-4 py-3 bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-white/20 transition">Test</button>
                </div>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Connected to Backend Service v1.0.4
                </p>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">API Key</label>
                <input
                    type="password"
                    defaultValue="sk_live_51M..."
                    className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-mono text-sm"
                />
            </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-dark-border flex justify-end gap-3">
            <button className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2">
                <Save size={18} /> Save Config
            </button>
        </div>
    </div>
);

export default Settings;
