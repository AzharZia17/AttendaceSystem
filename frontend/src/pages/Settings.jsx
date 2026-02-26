import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Camera, Bell, Shield, Server, Save, RotateCcw, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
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

// Toast Notification component for feedback
const Toast = ({ message, type = 'success', onClose }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className={`fixed bottom-4 right-4 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border z-50 ${type === 'success'
            ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
            : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400'
            }`}
    >
        {type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
        <span className="font-medium text-sm">{message}</span>
        <button onClick={onClose} className="ml-2 hover:opacity-70">&times;</button>
    </motion.div>
);

// Subcomponents for tabs
const SectionHeader = ({ title, description }) => (
    <div className="mb-6 border-b border-gray-100 dark:border-dark-border pb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </div>
);

const CameraSettings = () => {
    const [camera, setCamera] = useState('Facetime HD Camera');
    const [resolution, setResolution] = useState('1080p (Full HD)');
    const [sensitivity, setSensitivity] = useState(85);
    const [livePreview, setLivePreview] = useState(true);
    const [toast, setToast] = useState(null);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('cameraConfig');
        if (saved) {
            const config = JSON.parse(saved);
            setCamera(config.camera || 'Facetime HD Camera');
            setResolution(config.resolution || '1080p (Full HD)');
            setSensitivity(config.sensitivity || 85);
            setLivePreview(config.livePreview !== undefined ? config.livePreview : true);
        }
    }, []);

    const handleSave = () => {
        const config = { camera, resolution, sensitivity, livePreview };
        localStorage.setItem('cameraConfig', JSON.stringify(config));
        setToast({ message: 'Camera configuration saved successfully!', type: 'success' });
        setTimeout(() => setToast(null), 3000);
    };

    const handleReset = () => {
        setCamera('Facetime HD Camera');
        setResolution('1080p (Full HD)');
        setSensitivity(85);
        setLivePreview(true);
    };

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <SectionHeader title="Camera Configuration" description="Manage video input sources and detection sensitivity." />
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Default Camera</label>
                        <select
                            value={camera}
                            onChange={(e) => setCamera(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                        >
                            <option>Facetime HD Camera</option>
                            <option>External USB Camera</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Resolution</label>
                        <select
                            value={resolution}
                            onChange={(e) => setResolution(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                        >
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
                            <span className="text-sm font-bold text-primary-600 dark:text-primary-400">{sensitivity}%</span>
                        </div>
                        <input
                            type="range"
                            min="50" max="100"
                            value={sensitivity}
                            onChange={(e) => setSensitivity(Number(e.target.value))}
                            className="w-full accent-primary-500"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <div
                            onClick={() => setLivePreview(!livePreview)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${livePreview ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                        >
                            <span className={`${livePreview ? 'translate-x-6' : 'translate-x-1'} inline-block w-4 h-4 transform bg-white rounded-full transition-transform`} />
                        </div>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Enable Live Preview</span>
                    </label>
                    <button className="text-primary-600 dark:text-primary-400 text-sm font-semibold hover:underline">Test Camera</button>
                </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-dark-border flex justify-end gap-3">
                <button onClick={handleReset} className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-dark-bg transition">Reset</button>
                <button onClick={handleSave} className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2">
                    <Save size={18} /> Save Changes
                </button>
            </div>
        </div>
    );
};

const NotificationSettings = () => {
    const [smsAlerts, setSmsAlerts] = useState(true);
    const [emailReports, setEmailReports] = useState(false);
    const [notifyEvents, setNotifyEvents] = useState({
        Present: true,
        Absent: true,
        'Late Arrival': true
    });
    const [toast, setToast] = useState(null);

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem('notificationConfig');
        if (saved) {
            const config = JSON.parse(saved);
            setSmsAlerts(config.smsAlerts !== undefined ? config.smsAlerts : true);
            setEmailReports(config.emailReports !== undefined ? config.emailReports : false);
            if (config.notifyEvents) {
                setNotifyEvents(config.notifyEvents);
            }
        }
    }, []);

    const handleSave = () => {
        const config = { smsAlerts, emailReports, notifyEvents };
        localStorage.setItem('notificationConfig', JSON.stringify(config));
        setToast({ message: 'Notification preferences saved successfully!', type: 'success' });
        setTimeout(() => setToast(null), 3000);
    };

    const toggleEvent = (event) => {
        setNotifyEvents(prev => ({
            ...prev,
            [event]: !prev[event]
        }));
    };

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <SectionHeader title="Parent Notifications" description="Configure alerts sent to parents/guardians." />
            <div className="space-y-6">
                <div className="flex justify-between items-center bg-gray-50 dark:bg-dark-bg p-4 rounded-xl border border-gray-200 dark:border-dark-border">
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">SMS Alerts</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Send instant SMS for attendance events</p>
                    </div>
                    <div
                        onClick={() => setSmsAlerts(!smsAlerts)}
                        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors cursor-pointer ${smsAlerts ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                    >
                        <span className={`${smsAlerts ? 'translate-x-6' : 'translate-x-1'} inline-block w-4 h-4 transform bg-white rounded-full transition-transform`} />
                    </div>
                </div>
                <div className="flex justify-between items-center bg-gray-50 dark:bg-dark-bg p-4 rounded-xl border border-gray-200 dark:border-dark-border">
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">Email Reports</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Send weekly attendance summaries</p>
                    </div>
                    <div
                        onClick={() => setEmailReports(!emailReports)}
                        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors cursor-pointer ${emailReports ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                    >
                        <span className={`${emailReports ? 'translate-x-6' : 'translate-x-1'} inline-block w-4 h-4 transform bg-white rounded-full transition-transform`} />
                    </div>
                </div>

                <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Notify when student is:</h4>
                    <div className="space-y-2">
                        {['Present', 'Absent', 'Late Arrival'].map((status) => (
                            <label key={status} className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={notifyEvents[status]}
                                    onChange={() => toggleEvent(status)}
                                    className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">{status}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-dark-border flex justify-end gap-3">
                <button onClick={handleSave} className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2">
                    <Save size={18} /> Save Settings
                </button>
            </div>
        </div>
    );
};

const SecuritySettings = () => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);

    const handlePasswordChange = async () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            setToast({ message: 'Please fill in all password fields.', type: 'error' });
            setTimeout(() => setToast(null), 3000);
            return;
        }

        if (newPassword !== confirmPassword) {
            setToast({ message: 'New passwords do not match.', type: 'error' });
            setTimeout(() => setToast(null), 3000);
            return;
        }

        if (newPassword.length < 6) {
            setToast({ message: 'New password must be at least 6 characters.', type: 'error' });
            setTimeout(() => setToast(null), 3000);
            return;
        }

        setLoading(true);
        try {
            const response = await api.post('/auth/change-password', {
                current_password: currentPassword,
                new_password: newPassword
            });

            setToast({ message: response.data.message || 'Password updated successfully!', type: 'success' });
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (error) {
            const errorMessage = error.response?.data?.detail || 'Failed to update password. Please check your current password.';
            setToast({ message: errorMessage, type: 'error' });
        } finally {
            setLoading(false);
            setTimeout(() => setToast(null), 3000);
        }
    };

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <SectionHeader title="Security & Access" description="Manage admin credentials and system security." />
            <div className="space-y-6 max-w-lg">
                <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Change Password</h4>
                    <div className="relative">
                        <input
                            type={showCurrentPassword ? "text" : "password"}
                            placeholder="Current Password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-gray-400 pr-12"
                        />
                        <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                        >
                            {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    <div className="relative">
                        <input
                            type={showNewPassword ? "text" : "password"}
                            placeholder="New Password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-gray-400 pr-12"
                        />
                        <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                        >
                            {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm New Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-gray-400 pr-12"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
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
                <button
                    onClick={handlePasswordChange}
                    disabled={loading}
                    className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2 disabled:opacity-70"
                >
                    {loading ? (
                        <svg className="animate-spin h-5 w-5 mr-1 text-white" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : <Save size={18} />}
                    {loading ? 'Updating...' : 'Update credentials'}
                </button>
            </div>
        </div>
    );
};

import api from '../services/api';

const APISettings = () => {
    const [baseUrl, setBaseUrl] = useState('http://localhost:8000/api/v1');
    const [apiKey, setApiKey] = useState('sk_live_51M...');
    const [showApiKey, setShowApiKey] = useState(false);
    const [testing, setTesting] = useState(false);
    const [testStatus, setTestStatus] = useState(null); // 'success' | 'error' | null
    const [testMessage, setTestMessage] = useState('');
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem('apiConfig');
        if (saved) {
            const config = JSON.parse(saved);
            if (config.baseUrl) setBaseUrl(config.baseUrl);
            if (config.apiKey) setApiKey(config.apiKey);
        }
    }, []);

    const handleSave = () => {
        const config = { baseUrl, apiKey };
        localStorage.setItem('apiConfig', JSON.stringify(config));

        // Also update the axios instance defaults if needed
        api.defaults.baseURL = baseUrl;

        setToast({ message: 'API configuration saved successfully!', type: 'success' });
        setTimeout(() => setToast(null), 3000);
    };

    const handleTest = async () => {
        setTesting(true);
        setTestStatus(null);
        setTestMessage('');

        try {
            // A simple ping request to verify connection using the provided base URL
            const timestamp = new Date().getTime(); // Prevent caching
            const response = await fetch(`${baseUrl}/students/?limit=1`);
            if (response.ok) {
                setTestStatus('success');
                setTestMessage('Connected to Backend Service successfully');
            } else {
                setTestStatus('error');
                setTestMessage(`Connection failed with status: ${response.status}`);
            }
        } catch (error) {
            setTestStatus('error');
            setTestMessage('Failed to connect to the backend server.');
        } finally {
            setTesting(false);
        }
    };

    return (
        <div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <SectionHeader title="API Configuration" description="Manage backend endpoints and keys." />
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Backend base URL</label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={baseUrl}
                            onChange={(e) => setBaseUrl(e.target.value)}
                            className="flex-1 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-mono text-sm"
                        />
                        <button
                            onClick={handleTest}
                            disabled={testing}
                            className="px-4 py-3 bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-white/20 transition disabled:opacity-50"
                        >
                            {testing ? 'Testing...' : 'Test'}
                        </button>
                    </div>
                    {testMessage && (
                        <p className={`text-xs flex items-center gap-1 ${testStatus === 'success' ? 'text-emerald-500' : 'text-red-500'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${testStatus === 'success' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                            {testMessage}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">API Key</label>
                    <div className="relative">
                        <input
                            type={showApiKey ? "text" : "password"}
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-xl px-4 py-3 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/20 transition-all font-mono text-sm pr-12"
                        />
                        <button
                            type="button"
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                        >
                            {showApiKey ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-dark-border flex justify-end gap-3">
                <button onClick={handleSave} className="px-6 py-2.5 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 shadow-lg shadow-primary-500/20 transition flex items-center gap-2">
                    <Save size={18} /> Save Config
                </button>
            </div>
        </div>
    );
};

export default Settings;
