import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, ShieldCheck, Users, BarChart3, Zap, Database, Server, Code2, Cpu, ScanFace, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();
    const { scrollY } = useScroll();

    // Parallax effects
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <div className="min-h-screen bg-[#050511] text-white overflow-hidden font-sans selection:bg-cyan-500/30">

            {/* Background Ambience */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow delay-1000"></div>
                <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[30vw] h-[30vw] bg-fuchsia-600/10 rounded-full blur-[100px] mix-blend-screen"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
            </div>

            {/* Navbar */}
            <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/5 bg-[#050511]/70 backdrop-blur-xl">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg group-hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300">
                            <ScanFace className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-cyan-200 transition-all">
                            FaceAttend<span className="text-cyan-500">.ai</span>
                        </span>
                    </div>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-6 py-2 rounded-full border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 flex items-center gap-2 text-sm font-medium tracking-wide group"
                    >
                        Launch App
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 z-10">
                <motion.div
                    style={{ y: y1 }}
                    className="container mx-auto px-4 text-center"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        <span className="text-sm font-medium text-gray-300">System Online v1.0</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-tight"
                    >
                        The Future of <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 animate-gradient-x">
                            Attendance
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        Effortless, contactless, and secure using advanced computer vision.
                        Experience the next generation of institutional management.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col md:flex-row gap-6 justify-center"
                    >
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Get Started <Zap className="w-5 h-5" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>

                        <button className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 backdrop-blur-md font-medium text-lg transition-all flex items-center gap-2 group">
                            Is it accurate?
                            <span className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded ml-2 group-hover:bg-cyan-500 group-hover:text-white transition-colors">99.8%</span>
                        </button>
                    </motion.div>
                </motion.div>

                {/* Floating UI Elements (Decorative) */}
                <motion.div style={{ y: y2 }} className="absolute right-[10%] top-[30%] hidden lg:block">
                    <div className="p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl rotate-6 hover:rotate-0 transition-transform duration-500 cursor-default">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400"><ScanFace size={16} /></div>
                            <div>
                                <p className="text-xs text-gray-400">Recognition Status</p>
                                <p className="font-bold text-sm text-green-400">Match Found</p>
                            </div>
                        </div>
                        <div className="h-1 w-32 bg-gray-800 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[95%]"></div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Features Grid */}
            <section className="relative py-32 z-10 bg-[#050511]/50 backdrop-blur-sm">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Camera size={32} className="text-cyan-400" />}
                            title="WebRTC Powered"
                            desc="Zero plugins. accesses your camera natively for instant, high-performance video streams."
                            delay={0}
                        />
                        <FeatureCard
                            icon={<Cpu size={32} className="text-violet-400" />}
                            title="Model Agnostic"
                            desc="Designed to plug-and-play with FaceNet, Dlib, or any custom recognition model."
                            delay={0.2}
                        />
                        <FeatureCard
                            icon={<BarChart3 size={32} className="text-fuchsia-400" />}
                            title="Instant Analytics"
                            desc="Real-time visualizations and reports generated the moment a face is scanned."
                            delay={0.4}
                        />
                    </div>
                </div>
            </section>

            {/* Tech Stack Banner */}
            <section className="py-20 border-t border-white/5 bg-gradient-to-b from-[#050511] to-black">
                <div className="container mx-auto px-6 text-center">
                    <h3 className="text-gray-500 uppercase tracking-[0.2em] text-sm font-semibold mb-12">Built with Modern Architecture</h3>
                    <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        <TechBadge icon={<Code2 />} name="React 18" />
                        <TechBadge icon={<Server />} name="FastAPI" />
                        <TechBadge icon={<Database />} name="PostgreSQL" />
                        <TechBadge icon={<Cpu />} name="TensorFlow" />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 bg-black border-t border-white/10 text-center text-gray-500 text-sm">
                <p>© 2025 Smart Attendance System. Final Year Project.</p>
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        whileHover={{ y: -5 }}
        className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 group"
    >
        <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform duration-300">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-100">{title}</h3>
        <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            {desc}
        </p>
    </motion.div>
)

const TechBadge = ({ icon, name }) => (
    <div className="flex flex-col items-center gap-3 hover:text-white transition-colors cursor-default group">
        <div className="p-3 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
            {React.cloneElement(icon, { size: 28 })}
        </div>
        <span className="font-medium tracking-wide">{name}</span>
    </div>
)

export default LandingPage;
