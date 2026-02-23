import React, { useRef, useState, useEffect } from 'react';
import { Camera, CheckCircle, XCircle, ScanFace, Loader2, AlertTriangle, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const LiveAttendance = () => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'failed', 'scanning'
    const [lastRecord, setLastRecord] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
            setError(null);
        } catch (err) {
            console.error("Error accessing camera:", err);
            setError("Could not access camera. Please allow permissions.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const captureFrame = () => {
        if (!videoRef.current || !canvasRef.current || loading) return;

        // Draw current video frame to hidden canvas
        const context = canvasRef.current.getContext('2d');
        context.drawImage(videoRef.current, 0, 0, 640, 480);

        // Convert to blob and send
        canvasRef.current.toBlob(blob => sendFrameToBackend(blob), 'image/jpeg');
    };

    const sendFrameToBackend = async (blob) => {
        setLoading(true);
        setStatus('scanning');

        const formData = new FormData();
        formData.append('file', blob, 'capture.jpg');

        try {
            const response = await axios.post('http://localhost:8000/api/v1/attendance/mark', formData);

            if (response.data.status === 'success') {
                setStatus('success');
                setLastRecord(response.data);
            } else {
                setStatus('failed');
            }
        } catch (error) {
            console.error("Attendance API Error:", error);
            setStatus('failed');
        } finally {
            setLoading(false);
            // Auto-reset status after 3 seconds so user can scan again
            setTimeout(() => setStatus(null), 3000);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8 p-4">
            {/* Camera Feed Container */}
            <div className="relative w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-gray-200 dark:ring-dark-border group">

                {error ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-red-500 bg-gray-100 dark:bg-dark-card">
                        <AlertTriangle size={48} className="mb-4" />
                        <p className="text-lg font-bold">{error}</p>
                    </div>
                ) : (
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover transform scale-x-[-1]"
                    />
                )}
                <canvas ref={canvasRef} width="640" height="480" className="hidden" />

                {/* Professional Overlay Overlay */}
                <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between z-10">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                        <div className="bg-white/90 dark:bg-black/60 backdrop-blur-md text-primary-700 dark:text-primary-400 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-sm border border-white/20">
                            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></div>
                            LIVE MONITORING ACTIVE
                        </div>
                        <div className="bg-white/90 dark:bg-black/60 backdrop-blur-md text-gray-600 dark:text-gray-300 px-4 py-2 rounded-lg text-xs font-mono border border-white/20 shadow-sm">
                            CAM_01 • 1080p
                        </div>
                    </div>

                    {/* Target Reticle */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/30 rounded-3xl">
                        <div className="absolute top-0 left-0 w-8 h-8 boundary-corner border-t-4 border-l-4 border-white/80 rounded-tl-xl"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 boundary-corner border-t-4 border-r-4 border-white/80 rounded-tr-xl"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 boundary-corner border-b-4 border-l-4 border-white/80 rounded-bl-xl"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 boundary-corner border-b-4 border-r-4 border-white/80 rounded-br-xl"></div>

                        {/* Scanning Line */}
                        {(loading || status === 'scanning') && (
                            <motion.div
                                initial={{ top: "0%" }}
                                animate={{ top: "100%" }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-[2px] bg-primary-400 shadow-[0_0_15px_rgba(52,211,153,0.6)]"
                            />
                        )}
                    </div>
                </div>

                {/* Status Modals */}
                <AnimatePresence>
                    {status === 'success' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-20"
                        >
                            <div className="bg-white dark:bg-dark-card p-8 rounded-3xl text-center border border-emerald-100 dark:border-emerald-500/20 shadow-2xl max-w-sm w-full mx-4">
                                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Identity Verified</h3>
                                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{lastRecord?.student}</p>
                                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-dark-border grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-gray-500 dark:text-gray-400 text-xs uppercase">Confidence</p>
                                        <p className="font-mono font-bold text-gray-700 dark:text-gray-200">{(lastRecord?.confidence * 100).toFixed(1)}%</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-500 dark:text-gray-400 text-xs uppercase">Time</p>
                                        <p className="font-mono font-bold text-gray-700 dark:text-gray-200">{lastRecord?.time}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {status === 'failed' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-20"
                        >
                            <div className="bg-white dark:bg-dark-card p-8 rounded-3xl text-center border border-red-100 dark:border-red-500/20 shadow-2xl max-w-sm w-full mx-4">
                                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <XCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h3>
                                <p className="text-gray-600 dark:text-gray-400">Match not found in database.</p>
                                <button onClick={() => setStatus(null)} className="mt-6 text-sm text-primary-600 dark:text-primary-400 hover:underline font-semibold uppercase tracking-wider">Retry Scan</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={captureFrame}
                    disabled={loading || error || status === 'scanning'}
                    className="group relative inline-flex items-center justify-center gap-3 px-12 py-4 font-bold text-white transition-all duration-200 bg-primary-600 rounded-full hover:bg-primary-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-1 overflow-hidden"
                >
                    {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <ScanFace className="w-6 h-6" />}
                    <span className="text-lg tracking-wide">{loading ? 'Processing...' : 'Authenticate'}</span>
                </button>
            </div>
        </div>
    );
};

export default LiveAttendance;
