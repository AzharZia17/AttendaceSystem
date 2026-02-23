import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token') || sessionStorage.getItem('token') || null);
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);

    // Provide a way to login and persist token
    const login = (newToken, rememberMe) => {
        setToken(newToken);
        setIsAuthenticated(true);
        if (rememberMe) {
            localStorage.setItem('token', newToken);
        } else {
            sessionStorage.setItem('token', newToken);
        }
    };

    // Provide a way to logout
    const logout = () => {
        setToken(null);
        setIsAuthenticated(false);
        localStorage.removeItem('token');
        sessionStorage.removeItem('token');
    };

    const value = {
        token,
        isAuthenticated,
        login,
        logout
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
