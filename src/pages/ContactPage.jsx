import React from 'react';
import { Link } from 'react-router-dom';

const ContactPage = () => {
        return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white overflow-x-hidden transition-colors duration-200 min-h-screen flex flex-col">
                <header className="sticky top-0 z-50 flex w-full items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#102216]/80 backdrop-blur-md px-6 py-3 lg:px-10">
                <div className="flex items-center gap-4 text-slate-900 dark:text-white">
                    <Link to="/" className="size-8 text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[32px]">manage_search</span>
                    </Link>
                    <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">AI Search</h2>
                </div>
                <div className="hidden md:flex flex-1 justify-end gap-8">
                        <Link to="/" className="text-slate-900 dark:text-slate-200 hover:text-primary text-sm font-medium leading-normal transition-colors">Home</Link>
                </div>
            </header>
            <div className="flex flex-col items-center w-full flex-1 px-4 py-8 md:px-10 md:py-12 lg:px-40">
                    <div className="w-full max-w-[960px] flex flex-col gap-12">
                        <div className="flex flex-col gap-4 text-center md:text-left">
                        <h1 className="text-slate-900 dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                            Contact & Support
                        </h1>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6">
                        <div className="lg:col-span-4 flex flex-col gap-8">
                            <div>
                                <h3 className="text-slate-900 dark:text-white text-xl font-bold mb-2">Get in touch</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-6">Reach out directly and we'll route your query to the right team.</p>
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <form className="bg-white dark:bg-[#152a1d] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm" onSubmit={(e) => e.preventDefault()}>
                                    <div className="flex flex-col gap-6">
                                        <label className="flex flex-col gap-2">
                                        <span className="text-slate-900 dark:text-slate-200 text-sm font-semibold">Message</span>
                                        <textarea className="form-textarea flex w-full min-h-[140px] resize-y rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black/20 px-4 py-3 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-slate-400 transition-all outline-none" placeholder="How can we help you?"></textarea>
                                    </label>
                                    <button className="w-full sm:w-auto flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary hover:bg-green-400 px-8 py-3 text-slate-900 font-bold transition-colors shadow-sm" type="submit">
                                        <span>Send Message</span>
                                    </button>
                                    </div>
                            </form>
                        </div>
                        </div>
                    </div>
            </div>
        </div>
        )
};

export default ContactPage;
