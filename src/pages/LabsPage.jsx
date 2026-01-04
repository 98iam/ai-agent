import React from 'react';
import { Link } from 'react-router-dom';

const LabsPage = () => {
    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark overflow-hidden">
            <aside className="hidden md:flex w-64 flex-col justify-between border-r border-[#e5e8e5] dark:border-[#2a3c30] bg-card-light dark:bg-card-dark p-4">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col px-2">
                        <h1 className="text-2xl font-bold leading-normal tracking-tight text-[#111813] dark:text-white">PerplexAI</h1>
                        <p className="text-[#61896f] text-xs font-medium uppercase tracking-wider">Intelligent Search</p>
                    </div>
                    <nav className="flex flex-col gap-2">
                        <Link to="/" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-background-light dark:hover:bg-[#25382c] group transition-colors">
                            <span className="material-symbols-outlined text-[#111813] dark:text-white group-hover:text-primary transition-colors">home</span>
                            <p className="text-[#111813] dark:text-white text-sm font-medium leading-normal">Home</p>
                        </Link>
                        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 dark:bg-primary/20 border border-primary/20">
                            <span className="material-symbols-outlined text-primary fill-1">science</span>
                            <p className="text-[#111813] dark:text-white text-sm font-bold leading-normal">AI Labs</p>
                        </div>
                    </nav>
                </div>
            </aside>
            <main className="flex-1 flex flex-col h-full overflow-y-auto relative z-0">
                    {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between p-4 border-b border-[#e5e8e5] dark:border-[#2a3c30] bg-card-light dark:bg-card-dark sticky top-0 z-20 text-[#111813] dark:text-white">
                    <span className="font-bold text-lg">PerplexAI</span>
                    <span className="material-symbols-outlined">menu</span>
                </div>
                <div className="flex-1 px-4 md:px-8 py-8 md:py-12 max-w-[1200px] mx-auto w-full">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
                        <div className="flex flex-col gap-3 max-w-2xl">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary text-[#111813]">Experimental</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em] text-[#111813] dark:text-white">AI Labs</h1>
                            <p className="text-[#61896f] dark:text-[#8baaa0] text-lg font-normal leading-relaxed">
                                Testing ground for our latest hybrid models. Explore beta features combining proprietary reasoning with external APIs.
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-20">
                        {/* Card 1 */}
                        <div className="@container group flex flex-col rounded-xl shadow-sm border border-[#e5e8e5] dark:border-[#2a3c30] bg-card-light dark:bg-card-dark overflow-hidden hover:border-primary/40 transition-all duration-300">
                            <div className="relative h-48 w-full bg-[#f0f4f2] dark:bg-[#15201a] overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                                <div className="w-full h-full bg-center bg-cover opacity-80" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAm6Pzn8tBMZHVtgmXDU6KbcwpHI1_VBis0FnFv_tH5lpq8NePBB1a2syJJeLUWIqeCx9vvY4950iFJcDZHUIu2gIOeLb4Zp0jKL4uQecjNoxD5wmhqhDZWsK33B7WE7It-JgKiHcbM55IIP7wvV5wOIpd694GnFn2StZ1wdD3qrQ2wS2RaEEcq25ipsqISDuGuhCYbVrVR9ToZSAn4ZuUh5VMALS1tEkhNZ34yAFsJvirfKnSLchE_KAMql_Bcoe6K-ajxh2rpBGE')"}}></div>
                                <div className="absolute top-4 left-4">
                                    <span className="inline-flex items-center rounded-md bg-white/90 dark:bg-black/60 backdrop-blur-sm px-2 py-1 text-xs font-bold text-primary ring-1 ring-inset ring-primary/20">BETA</span>
                                </div>
                            </div>
                            <div className="flex flex-col flex-1 p-5 gap-4">
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight mb-2 text-[#111813] dark:text-white">Deep Reasoning Mode</h3>
                                    <p className="text-[#61896f] dark:text-[#8baaa0] text-sm leading-relaxed">
                                        A slower, multi-step chain of thought process for complex queries.
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="@container group flex flex-col rounded-xl shadow-sm border border-[#e5e8e5] dark:border-[#2a3c30] bg-card-light dark:bg-card-dark overflow-hidden hover:border-primary/40 transition-all duration-300">
                            <div className="relative h-48 w-full bg-[#f0f4f2] dark:bg-[#15201a] overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 to-transparent"></div>
                                <div className="w-full h-full bg-center bg-cover opacity-80" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJmsb174yQ_1KHo0ZKDmst187wEcTjhZ5W9XwuJBU9lT8Km3JIfJyYqgtRBqoqtFHk33GbVsqjmbG6WldOAefSpI7xyYgSYtZ_Zb08HKqFzbadP9RJ-k7ieU0iDiT9wa6fnwDCrSSfNGhYCERpa0G0st6ey-9rWjrV_4jy_UUu0h_dG45t-j1y4exxQiAmhoQWl-_xKM5YuTMNqN0XHvPlXAX1MisvMbIphPKQMf-p-p1eSOT_meOMqRb1nKtU9GK2t9Z0O-mYabY')"}}></div>
                                    <div className="absolute top-4 left-4">
                                    <span className="inline-flex items-center rounded-md bg-white/90 dark:bg-black/60 backdrop-blur-sm px-2 py-1 text-xs font-bold text-orange-500 ring-1 ring-inset ring-orange-500/20">ALPHA</span>
                                </div>
                            </div>
                            <div className="flex flex-col flex-1 p-5 gap-4">
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight mb-2 text-[#111813] dark:text-white">Visual Synthesis</h3>
                                    <p className="text-[#61896f] dark:text-[#8baaa0] text-sm leading-relaxed">
                                        Generates real-time interactive charts based on numerical search results.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LabsPage;
