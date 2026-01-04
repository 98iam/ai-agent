import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signUp } from '../services/authService';

const SignUpPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignUp = async () => {
        await signUp(email, password);
        // After signup, redirect to login or home
        navigate('/login');
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark font-display text-[#111813] dark:text-white antialiased transition-colors duration-200">
        <header className="flex w-full items-center justify-between px-6 py-4 md:px-10 lg:px-20 z-10">
                <div className="flex items-center gap-2 cursor-pointer">
                <Link to="/" className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-green-700 dark:text-primary">
                    <span className="material-symbols-outlined text-[20px]">search_spark</span>
                </Link>
                <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">AI Search</h2>
            </div>
            <div className="hidden md:flex gap-4">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Already have an account?</span>
                <Link className="text-sm font-bold text-slate-900 dark:text-white hover:text-green-600 dark:hover:text-primary transition-colors" to="/login">Log in</Link>
            </div>
        </header>
        <div className="flex flex-1 flex-col lg:flex-row h-full">
                <div className="flex flex-1 flex-col justify-center px-4 sm:px-12 lg:px-20 py-10 z-10">
                <div className="w-full max-w-md mx-auto flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Create your account</h1>
                    </div>
                    <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); handleSignUp(); }}>
                            <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold text-slate-900 dark:text-slate-200" htmlFor="email">Email address</label>
                            <input
                                className="w-full rounded-lg border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm h-11 px-4 focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-semibold text-slate-900 dark:text-slate-200" htmlFor="password">Password</label>
                            <input
                                className="w-full rounded-lg border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm h-11 px-4 focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="pt-2">
                            <button className="flex w-full cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary text-slate-900 text-base font-bold tracking-tight hover:brightness-105 transition-all shadow-md shadow-primary/20" type="submit">
                                Create Account
                            </button>
                        </div>
                    </form>
                </div>
                </div>
        </div>
        </div>
    )
};

export default SignUpPage;
