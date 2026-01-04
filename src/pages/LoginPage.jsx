import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signIn } from '../services/authService';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        await signIn(email, password);
        // After login, redirect to home or dashboard
        navigate('/');
    };

    return (
    <div className="bg-background-light dark:bg-background-dark font-display flex flex-col min-h-screen text-text-main dark:text-white transition-colors duration-200">
        <header className="flex items-center justify-between px-6 py-4 md:px-10 border-b border-border-color/50 dark:border-white/10 bg-white/50 dark:bg-background-dark/50 backdrop-blur-sm fixed top-0 w-full z-10">
            <div className="flex items-center gap-3">
                <Link to="/" className="size-8 text-primary">
                    <span className="material-symbols-outlined text-[32px]">bolt</span>
                </Link>
                <h2 className="text-xl font-bold tracking-tight">SearchAI</h2>
            </div>
            <div>
                <Link className="text-sm font-medium text-text-secondary dark:text-gray-400 hover:text-primary transition-colors" to="/">Go to Home</Link>
            </div>
        </header>
        <main className="flex-grow flex items-center justify-center p-4 pt-20">
                <div className="w-full max-w-[480px] bg-white dark:bg-[#1a2e22] rounded-xl shadow-sm border border-border-color dark:border-white/5 overflow-hidden">
                <div className="px-8 pt-10 pb-6 text-center">
                    <h1 className="text-3xl font-bold text-text-main dark:text-white mb-2">Welcome back</h1>
                </div>
                    <form className="px-8 pb-10 space-y-6" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-main dark:text-gray-200" htmlFor="email">Email</label>
                        <input
                            className="form-input w-full rounded-lg border-border-color dark:border-white/10 bg-background-light dark:bg-background-dark/50 text-text-main dark:text-white h-12 px-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-main dark:text-gray-200" htmlFor="password">Password</label>
                        <input
                            className="form-input w-full rounded-lg border-border-color dark:border-white/10 bg-background-light dark:bg-background-dark/50 text-text-main dark:text-white h-12 px-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button className="w-full bg-primary hover:bg-[#0fd650] text-[#0a160d] font-bold h-12 rounded-lg transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2" type="submit">
                        <span>Log In</span>
                    </button>
                    </form>
                    <div className="bg-[#f0f4f2] dark:bg-white/5 py-4 px-8 text-center border-t border-border-color dark:border-white/10">
                    <p className="text-sm text-text-secondary dark:text-gray-400">
                        Don't have an account? <Link className="font-bold text-text-main dark:text-white hover:text-primary transition-colors" to="/signup">Sign up</Link>
                    </p>
                </div>
                </div>
        </main>
    </div>
    )
};

export default LoginPage;
