import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, ShieldCheck, Zap, ArrowRight, CheckCircle2, ChevronRight, LayoutDashboard, Database } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    return (
        <div className="min-h-screen bg-white dark:bg-[#0a0a0a] text-gray-900 dark:text-white font-sans selection:bg-emerald-500/20">

            {/* Minimal Navbar */}
            <nav className="fixed w-full z-50 top-0 left-0 bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-100 dark:border-white/5 transition-all">
                <div className="container mx-auto px-6 h-16 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                            <Camera size={18} />
                        </div>
                        <span>FaceAttend<span className="text-emerald-600">.ai</span></span>
                    </div>
                    <div className="flex items-center gap-4">
                        {isAuthenticated ? (
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="bg-gray-900 dark:bg-white text-white dark:text-black px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                            >
                                Open Dashboard
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium text-sm transition-colors"
                                >
                                    Log In
                                </button>
                                <button
                                    onClick={() => navigate('/signup')}
                                    className="bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-500/20"
                                >
                                    Sign Up
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section - Clean & Centered */}
            <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-8 border border-emerald-100 dark:border-emerald-900/30"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        System Operational v2.0
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-gray-900 dark:text-white"
                    >
                        Smart Attendance <br />
                        <span className="text-emerald-600 dark:text-emerald-500">Simplified.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Experience the fastest, most secure way to manage attendance.
                        Powered by advanced computer vision, designed for modern institutions.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        {isAuthenticated ? (
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20"
                            >
                                Enter Dashboard
                                <ArrowRight size={18} />
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate('/login')}
                                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20"
                            >
                                Admin Login
                                <ArrowRight size={18} />
                            </button>
                        )}
                        <button
                            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition-colors border border-gray-200 dark:border-white/10"
                        >
                            Read Documentation
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Minimal Features Grid */}
            <section className="py-20 bg-gray-50 dark:bg-[#0f0f0f] border-t border-gray-100 dark:border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <FeatureCard
                            icon={<Zap className="text-amber-500" />}
                            title="Lightning Fast"
                            desc="Real-time face recognition processing under 200ms."
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="text-emerald-500" />}
                            title="Secure & Private"
                            desc="Enterprise-grade encryption for all biometric data."
                        />
                        <FeatureCard
                            icon={<Database className="text-blue-500" />}
                            title="Easy Integration"
                            desc="Seamlessly connects with your existing database."
                        />
                    </div>
                </div>
            </section>

            {/* Quick dashboard preview / bottom CTA */}
            <section className="py-24 border-t border-gray-100 dark:border-white/5 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-bold mb-6">Ready to upgrade?</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xl mx-auto">
                        Join hundreds of institutions modernizing their attendance systems today.
                    </p>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline inline-flex items-center gap-1"
                    >
                        Launch Demonstration <ChevronRight size={16} />
                    </button>
                </div>
            </section>

            <footer className="py-8 border-t border-gray-100 dark:border-white/5 text-center text-sm text-gray-400 bg-white dark:bg-[#0a0a0a]">
                <p>&copy; 2025 Smart Attendance System</p>
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="p-6 bg-white dark:bg-[#151515] rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
        <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-white/5 flex items-center justify-center mb-4">
            {React.cloneElement(icon, { size: 24 })}
        </div>
        <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">{title}</h3>
        <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
            {desc}
        </p>
    </div>
);

export default LandingPage;
