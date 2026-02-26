import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import api from '../../services/api';

const ResetPassword = () => {
    const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Password validation state
    const [passwordChecks, setPasswordChecks] = useState({
        length: false,
        upper: false,
        lower: false,
        number: false,
        special: false
    });
    const [isPasswordStrong, setIsPasswordStrong] = useState(false);

    useEffect(() => {
        const p = formData.password;
        const checks = {
            length: p.length >= 8,
            upper: /[A-Z]/.test(p),
            lower: /[a-z]/.test(p),
            number: /[0-9]/.test(p),
            special: /[^A-Za-z0-9]/.test(p)
        };
        setPasswordChecks(checks);
        setIsPasswordStrong(Object.values(checks).every(Boolean));
    }, [formData.password]);

    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (!isPasswordStrong) {
            return setError("Please ensure your new password meets all strong password criteria.");
        }

        if (formData.password !== formData.confirmPassword) {
            return setError("Passwords do not match");
        }

        if (!token) {
            return setError("Invalid reset token");
        }

        setLoading(true);

        try {
            const response = await api.post('/auth/reset-password', {
                token: token,
                new_password: formData.password
            });
            setMessage(response.data.message || 'Password successfully reset. Redirecting...');
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.detail || 'An error occurred. Token may be expired.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout title="Reset Password" subtitle="Choose a new password for your account">
            {!token ? (
                <div className="text-center space-y-4">
                    <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                        Invalid or missing password reset token. Please request a new link.
                    </div>
                    <Link to="/forgot-password" className="text-emerald-600 hover:text-emerald-700 font-medium text-sm inline-block">
                        Go to Forgot Password
                    </Link>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm text-center">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="bg-emerald-50 text-emerald-700 p-3 rounded-md text-sm text-center">
                            {message}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors pr-12"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        {/* Password Strength Checklist */}
                        {formData.password && (
                            <div className="mt-3 space-y-1 bg-gray-50 p-3 rounded-lg border border-gray-100 text-xs">
                                <p className="font-semibold text-gray-700 mb-1 text-xs">Password Requirements:</p>
                                <ValidationItem passed={passwordChecks.length} text="At least 8 characters" />
                                <ValidationItem passed={passwordChecks.upper} text="At least one uppercase letter (A-Z)" />
                                <ValidationItem passed={passwordChecks.lower} text="At least one lowercase letter (a-z)" />
                                <ValidationItem passed={passwordChecks.number} text="At least one number (0-9)" />
                                <ValidationItem passed={passwordChecks.special} text="At least one special character (!@#$%^&*)" />
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors pr-12"
                                placeholder="••••••••"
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

                    <button
                        type="submit"
                        disabled={loading || !!message || !isPasswordStrong || !formData.password || formData.password !== formData.confirmPassword}
                        className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-lg hover:bg-emerald-700 transition-colors focus:ring-4 focus:ring-emerald-200 mt-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {loading ? (
                            <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : 'Reset Password'}
                    </button>

                    <p className="text-center text-sm text-gray-600 mt-4">
                        Remember your password?{' '}
                        <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-medium">
                            Log in
                        </Link>
                    </p>
                </form>
            )}
        </AuthLayout>
    );
};

const ValidationItem = ({ passed, text }) => (
    <div className="flex items-center gap-2">
        {passed ? (
            <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
        ) : (
            <XCircle size={14} className="text-gray-400 shrink-0" />
        )}
        <span className={passed ? "text-emerald-700" : "text-gray-500"}>{text}</span>
    </div>
);

export default ResetPassword;
