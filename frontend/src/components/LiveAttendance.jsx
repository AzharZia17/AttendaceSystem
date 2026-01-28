import React, { useRef, useState, useEffect } from 'react';
import { Camera, CheckCircle, XCircle, ScanFace, Loader2, AlertTriangle } from 'lucide-react';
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

            console.log("Response:", response.data);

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
            <div className="relative w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] ring-1 ring-white/10 group">

                {error ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-red-500 bg-black/80">
                        <AlertTriangle size={48} className="mb-4" />
                        <p className="text-lg font-bold">{error}</p>
                    </div>
                ) : (
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover transform scale-x-[-1] opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                    />
                )}
                <canvas ref={canvasRef} width="640" height="480" className="hidden" />

                {/* Sci-Fi HUD Overlay */}
                <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between z-10">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                        <div className="bg-black/60 backdrop-blur-md text-cyan-400 px-4 py-1.5 rounded-sm text-xs font-mono flex items-center gap-2 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
                            SYS.MONITORING_ACTIVE
                        </div>
                        <div className="bg-black/60 backdrop-blur-md text-white/70 px-4 py-1.5 rounded-sm text-xs font-mono border border-white/10">
                            CAM_01 // 1080p
                        </div>
                    </div>

                    {/* Target Reticle */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-cyan-500/30 rounded-lg">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>

                        {/* Scanning Line */}
                        {(loading || status === 'scanning') && (
                            <motion.div
                                initial={{ top: "0%" }}
                                animate={{ top: "100%" }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-[2px] bg-cyan-400 shadow-[0_0_15px_cyan]"
                            />
                        )}
                    </div>
                </div>

                {/* Status Modals */}
                <AnimatePresence>
                    {status === 'success' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-20"
                        >
                            <div className="bg-[#0c0c1d] p-8 rounded-2xl text-center border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                                <CheckCircle className="w-20 h-20 text-emerald-400 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                                <h3 className="text-2xl font-bold text-white mb-1">Identity Verified</h3>
                                <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mt-2">{lastRecord?.student}</p>
                                <p className="text-sm text-gray-400 mt-4 font-mono">
                                    Confidence: {(lastRecord?.confidence * 100).toFixed(1)}% | Time: {lastRecord?.time}
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {status === 'failed' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-20"
                        >
                            <div className="bg-[#0c0c1d] p-8 rounded-2xl text-center border border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.2)]">
                                <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                                <h3 className="text-2xl font-bold text-white mb-2">Access Denied</h3>
                                <p className="text-gray-400">Face signature did not match any known records.</p>
                                <button onClick={() => setStatus(null)} className="mt-6 text-sm text-cyan-400 hover:text-cyan-300 font-semibold uppercase tracking-wider">Retry Scan</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={captureFrame}
                    disabled={loading || error || status === 'scanning'}
                    className="group relative inline-flex items-center justify-center gap-3 px-12 py-4 font-bold text-white transition-all duration-200 bg-cyan-600 rounded-full hover:bg-cyan-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(8,145,178,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] hover:-translate-y-1 overflow-hidden"
                >
                    {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <ScanFace className="w-6 h-6" />}
                    <span className="text-lg tracking-wide uppercase">{loading ? 'Processing...' : 'Authenticate'}</span>

                    {/* Scan line effect inside button */}
                    <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1s_infinite]"></div>
                </button>
            </div>
        </div>
    );
};

export default LiveAttendance;
