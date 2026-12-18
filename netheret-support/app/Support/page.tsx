'use client';

import { useState, useEffect } from "react";

export default function Support() {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [showCookieBanner, setShowCookieBanner] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('eh_theme');
        if (savedTheme === 'dark') {
            setIsDarkMode(true);
        }

        const consent = localStorage.getItem('eh_cookie_consent');
        if (!consent) {
            setShowCookieBanner(true);
        }
    }, []);

    const toggleTheme = () => {
        const nextTheme = !isDarkMode;
        setIsDarkMode(nextTheme);
        localStorage.setItem('eh_theme', nextTheme ? 'dark' : 'light');
    };

    const handleAcceptCookies = () => {
        localStorage.setItem('eh_cookie_consent', 'true');
        setShowCookieBanner(false);
    };

    const handleDeclineCookies = () => {
        localStorage.setItem('eh_cookie_consent', 'false');
        setShowCookieBanner(false);
    };
