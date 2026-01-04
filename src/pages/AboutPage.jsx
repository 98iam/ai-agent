import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
        return (
        <div className="bg-background-light dark:bg-background-dark text-[#111813] dark:text-white font-display overflow-x-hidden min-h-screen flex flex-col">
            <div className="px-5 md:px-40 flex flex-1 justify-center py-5">
                    <header className="flex w-full max-w-[960px] items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e0e8e4] dark:border-b-[#1e3a29] px-4 md:px-10 py-3">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="size-6 text-primary">
                            <span className="material-symbols-outlined text-[24px]">travel_explore</span>
                        </Link>
                        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">SearchAI</h2>
                    </div>
                    <div className="flex flex-1 justify-end gap-8">
                        <Link to="/" className="text-sm font-medium leading-normal hover:text-primary transition-colors">Home</Link>
                        <Link to="/signup" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-[#111813] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity">
                            Sign Up
                        </Link>
                    </div>
                </header>
            </div>
            <div className="px-5 md:px-40 flex flex-1 justify-center py-5">
                <div className="flex flex-col max-w-[960px] flex-1">
                        <div className="flex flex-col gap-6 px-4 py-10 md:flex-row-reverse items-center">
                        <div className="w-full md:w-1/2 flex justify-center items-center">
                            <div className="relative w-full aspect-square max-w-[400px] rounded-xl overflow-hidden bg-gradient-to-br from-[#102216] to-[#1a3824] p-1 shadow-lg">
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                                    <div className="relative h-full w-full rounded-lg flex items-center justify-center">
                                    <div className="relative flex items-center justify-center size-32 rounded-full bg-primary/20 backdrop-blur-md border border-primary/50 shadow-[0_0_30px_rgba(19,236,91,0.3)]">
                                        <span className="material-symbols-outlined text-6xl text-primary">smart_toy</span>
                                    </div>
                                    </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-6 w-full md:w-1/2">
                                <div className="flex flex-col gap-4 text-left">
                                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dbe6df] dark:border-[#2a4535] bg-white dark:bg-[#1a3824] px-3 py-1">
                                    <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                                    <span className="text-xs font-bold text-[#111813] dark:text-white">Live Indexing Active</span>
                                </div>
                                <h1 className="text-[#111813] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl">
                                    Intelligence,<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-600">Verified.</span>
                                </h1>
                                <h2 className="text-[#3c4a41] dark:text-[#a3b8ad] text-base font-normal leading-relaxed md:text-lg">
                                    We don't just generate text. We combine the world's best LLMs with our proprietary truth-seeking engine.
                                </h2>
                                </div>
                        </div>
                        </div>
                </div>
            </div>
        </div>
        )
};

export default AboutPage;
