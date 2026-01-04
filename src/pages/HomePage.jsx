import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HomePage = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
            {/* Top Navigation */}
            <div className="w-full bg-white dark:bg-background-dark border-b border-[#f0f5f1] dark:border-[#1c3021] sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <header className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                            <div className="text-primary">
                                <span className="material-symbols-outlined text-3xl">bolt</span>
                            </div>
                            <h2 className="text-text-main dark:text-white text-xl font-bold tracking-tight">AI Search</h2>
                        </div>
                        {/* Desktop Nav */}
                        <div className="hidden md:flex flex-1 justify-end items-center gap-8">
                            <nav className="flex items-center gap-6">
                                <Link className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors" to="/about">How it Works</Link>
                                <Link className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors" to="/labs">Features</Link>
                                <Link className="text-text-main dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors" to="/contact">Support</Link>
                            </nav>
                            <div className="flex gap-3">
                                <Link to="/login" className="flex items-center justify-center rounded-lg h-9 px-4 bg-transparent border border-gray-200 dark:border-[#2a4530] text-text-main dark:text-white text-sm font-bold hover:bg-gray-50 dark:hover:bg-[#1a3320] transition-colors">
                                    Sign In
                                </Link>
                                <Link to="/signup" className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary text-text-main text-sm font-bold shadow-sm shadow-primary/50 hover:bg-primary/90 transition-colors">
                                    Sign Up
                                </Link>
                            </div>
                        </div>
                        {/* Mobile Menu Button */}
                        <button className="md:hidden text-text-main dark:text-white">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </header>
                </div>
            </div>

            {/* Hero Section */}
            <main className="flex-grow flex flex-col">
                <div className="w-full flex justify-center py-12 md:py-20 lg:py-28 px-4">
                    <div className="max-w-4xl w-full flex flex-col items-center text-center gap-8">
                        <div className="flex flex-col gap-4 max-w-3xl">
                            <h1 className="text-text-main dark:text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                                Search the web.<br /><span className="text-primary">Understand the world.</span>
                            </h1>
                            <h2 className="text-text-muted dark:text-gray-400 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto">
                                Combining the best external AI with our proprietary logic for instant, accurate, and cited answers without the noise.
                            </h2>
                        </div>
                        {/* Large Search Input */}
                        <div className="w-full max-w-2xl mt-4 relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-blue-400/30 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative flex items-center w-full h-14 md:h-16 bg-white dark:bg-[#152a1a] rounded-xl shadow-lg border border-gray-100 dark:border-[#2a4530] overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                                <div className="pl-5 pr-3 text-text-muted dark:text-gray-400">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input className="flex-1 h-full bg-transparent border-none text-text-main dark:text-white placeholder:text-gray-400 focus:ring-0 text-base md:text-lg" placeholder="Ask anything... (e.g. 'Explain quantum computing')" type="text" />
                                <div className="pr-2 flex items-center gap-2">
                                    <button className="p-2 text-text-muted hover:text-primary transition-colors dark:text-gray-400 dark:hover:text-primary rounded-lg hover:bg-gray-50 dark:hover:bg-white/5" title="Voice Search">
                                        <span className="material-symbols-outlined">mic</span>
                                    </button>
                                    <Link to="/search" className="hidden md:flex items-center gap-2 h-10 px-5 bg-primary hover:bg-primary/90 text-text-main text-sm font-bold rounded-lg transition-colors">
                                        <span>Ask</span>
                                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                                    </Link>
                                    {/* Mobile send button */}
                                    <Link to="/search" className="md:hidden flex items-center justify-center h-10 w-10 bg-primary hover:bg-primary/90 text-text-main rounded-lg transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                    </Link>
                                </div>
                            </div>
                            {/* Search Suggestions */}
                            <div className="flex flex-wrap justify-center gap-2 mt-4 text-xs md:text-sm text-text-muted dark:text-gray-500">
                                <span className="font-medium">Try asking:</span>
                                <Link to="/search" className="hover:text-primary hover:underline decoration-primary underline-offset-2 transition-colors">History of Rome</Link>
                                <span className="text-gray-300 dark:text-gray-700">•</span>
                                <Link to="/search" className="hover:text-primary hover:underline decoration-primary underline-offset-2 transition-colors">Best Sushi in Tokyo</Link>
                                <span className="text-gray-300 dark:text-gray-700">•</span>
                                <Link to="/search" className="hover:text-primary hover:underline decoration-primary underline-offset-2 transition-colors">Latest Tech News</Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="w-full bg-white dark:bg-[#152a1a] py-16 md:py-24 border-y border-[#f0f5f1] dark:border-[#2a4530]">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        <div className="flex flex-col gap-10">
                            <div className="flex flex-col gap-2 max-w-2xl">
                                <h3 className="text-primary font-bold text-sm tracking-wider uppercase">Why AI Search?</h3>
                                <h2 className="text-text-main dark:text-white text-3xl md:text-4xl font-bold leading-tight">
                                    Powering the next generation of knowledge discovery
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Feature 1 */}
                                <div className="flex flex-col gap-4 p-6 rounded-xl border border-gray-100 dark:border-[#2a4530] bg-background-light dark:bg-background-dark/50 hover:border-primary/30 transition-colors group">
                                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-[#1a3320] flex items-center justify-center text-primary shadow-sm border border-gray-100 dark:border-[#2a4530]">
                                        <span className="material-symbols-outlined">menu_book</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-text-main dark:text-white text-lg font-bold group-hover:text-primary transition-colors">Citations Included</h3>
                                        <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                            Trust but verify. We never hallucinate sources. Every claim is backed by a direct link to the origin of the information.
                                        </p>
                                    </div>
                                </div>
                                {/* Feature 2 */}
                                <div className="flex flex-col gap-4 p-6 rounded-xl border border-gray-100 dark:border-[#2a4530] bg-background-light dark:bg-background-dark/50 hover:border-primary/30 transition-colors group">
                                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-[#1a3320] flex items-center justify-center text-primary shadow-sm border border-gray-100 dark:border-[#2a4530]">
                                        <span className="material-symbols-outlined">bolt</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-text-main dark:text-white text-lg font-bold group-hover:text-primary transition-colors">Real-Time Data</h3>
                                        <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                            Stop relying on cut-off dates. Our engine browses the live web to bring you the most current news, stock prices, and events.
                                        </p>
                                    </div>
                                </div>
                                {/* Feature 3 */}
                                <div className="flex flex-col gap-4 p-6 rounded-xl border border-gray-100 dark:border-[#2a4530] bg-background-light dark:bg-background-dark/50 hover:border-primary/30 transition-colors group">
                                    <div className="w-12 h-12 rounded-lg bg-white dark:bg-[#1a3320] flex items-center justify-center text-primary shadow-sm border border-gray-100 dark:border-[#2a4530]">
                                        <span className="material-symbols-outlined">shield_lock</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-text-main dark:text-white text-lg font-bold group-hover:text-primary transition-colors">Privacy First</h3>
                                        <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                            Your curiosity is your business. We don't sell your query data to advertisers or third parties. Search with confidence.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Carousel / Example Section */}
                <div className="w-full py-16 md:py-24">
                    <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-text-main dark:text-white text-2xl font-bold">See what others are finding</h2>
                        </div>
                        <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scrollbar-hide">
                            {/* Card 1 */}
                            <div className="snap-start shrink-0 w-[300px] md:w-[350px] flex flex-col gap-3 rounded-xl border border-gray-100 dark:border-[#2a4530] bg-white dark:bg-[#152a1a] p-4 hover:shadow-md transition-shadow">
                                <div className="w-full aspect-video rounded-lg bg-gray-100 dark:bg-[#0f1f13] overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20"></div>
                                    <img alt="Quantum" className="w-full h-full object-cover mix-blend-overlay opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2o2OV7AsFnbxKNVzy0JBi0I_whREMtn0zB1KJF9TTsQm_A7e4-W2UogtHKwO62UJLmiUMnhKwuiUx35SXBGFSYiF0MR-UepdCUzzbZI1yx2GHS-x_j7QL665PmcM6kASx0VVTvbNNfu14KG4yO0FEUG3axeq0J-_5gXLgqCgSqkjwY4BgQ8k_BNPtDfbMsmmej3tQtkPcjvr_oXnNTbLS9S4JoiyPj9S-Kia8I0QDEvXRxJzDR87f_Xyr-hXiVEDe2xP_9CcPuXM" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Science</span>
                                    </div>
                                    <h4 className="text-text-main dark:text-white font-bold text-lg">Quantum Computing 101</h4>
                                    <p className="text-text-muted dark:text-gray-400 text-sm mt-1 line-clamp-2">A concise explanation covering qubits, superposition, and entanglement.</p>
                                </div>
                            </div>
                            {/* Card 2 */}
                            <div className="snap-start shrink-0 w-[300px] md:w-[350px] flex flex-col gap-3 rounded-xl border border-gray-100 dark:border-[#2a4530] bg-white dark:bg-[#152a1a] p-4 hover:shadow-md transition-shadow">
                                <div className="w-full aspect-video rounded-lg bg-gray-100 dark:bg-[#0f1f13] overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-red-500/20"></div>
                                    <img alt="Sushi" className="w-full h-full object-cover mix-blend-overlay opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZOX7-2vrvC2mOZScfTBr6hkLtWvxUBnKwZF1nsr9sdnD46VlG5qcnNhQTR2cnnZ8n21ebEH2VRyzFfGnF6evfOZWpr1BcL7xiWfJc3dTjS_brltoRhjMQmqIK7zt0P8NHiLZeP6lpNI4xc_6XNhP-g0DsqmtBBIyGvyMagA5CaLRyGFwPqunqN2tw04LpEgHemrlAOvFBimlF4kn0RbVHy6OENW3a60fxqas8i0lNNkMtqUoiQTOZWKzPVyRR5OrAVhvywOGVeLY" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Travel</span>
                                    </div>
                                    <h4 className="text-text-main dark:text-white font-bold text-lg">Best Sushi in Tokyo</h4>
                                    <p className="text-text-muted dark:text-gray-400 text-sm mt-1 line-clamp-2">Aggregated reviews from top food blogs and travel guides.</p>
                                </div>
                            </div>
                            {/* Card 3 */}
                            <div className="snap-start shrink-0 w-[300px] md:w-[350px] flex flex-col gap-3 rounded-xl border border-gray-100 dark:border-[#2a4530] bg-white dark:bg-[#152a1a] p-4 hover:shadow-md transition-shadow">
                                <div className="w-full aspect-video rounded-lg bg-gray-100 dark:bg-[#0f1f13] overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-teal-500/20"></div>
                                    <img alt="Circuit" className="w-full h-full object-cover mix-blend-overlay opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTjLXL2jLFGyLE63bV-d2miUtRktvGdLm8wz67SCAmZhCLOeqC6rfthtxocrIc1O_6eGnAGfo91LTX2-bVmI6Cgm3Bcn_rV5vpW-lONGZRQOAm6WqklDGr7igcWvSjYARf0EdAKLJnifRN5ladZ_CW-8_l_6ahQNyc6mU4f8gc3Ni812SzUi0Fhmhv4LCbdrms009V20ijnUDmQUoxcw2H39Fm8eqgf5MquP-n5hFM-7UGA5oI_qHnzN0dnY83CG9YgZW00YuSZEA" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Tech</span>
                                    </div>
                                    <h4 className="text-text-main dark:text-white font-bold text-lg">Latest AI Regulation News</h4>
                                    <p className="text-text-muted dark:text-gray-400 text-sm mt-1 line-clamp-2">Summarized headlines from the last 24 hours.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-background-dark border-t border-[#f0f5f1] dark:border-[#1c3021] py-12">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <div className="text-primary">
                                    <span className="material-symbols-outlined text-3xl">bolt</span>
                                </div>
                                <span className="text-text-main dark:text-white text-lg font-bold">AI Search</span>
                            </div>
                            <p className="text-text-muted dark:text-gray-400 text-sm">
                                The search engine that reads the internet for you. Reliable, cited, and fast.
                            </p>
                        </div>
                        <div className="col-span-1">
                            <h4 className="text-text-main dark:text-white font-bold mb-4">Product</h4>
                            <ul className="flex flex-col gap-2 text-sm text-text-muted dark:text-gray-400">
                                <li><Link to="/about" className="hover:text-primary transition-colors">How it Works</Link></li>
                                <li><Link to="#" className="hover:text-primary transition-colors">Pricing</Link></li>
                            </ul>
                        </div>
                        <div className="col-span-1">
                            <h4 className="text-text-main dark:text-white font-bold mb-4">Company</h4>
                            <ul className="flex flex-col gap-2 text-sm text-text-muted dark:text-gray-400">
                                <li><Link to="#" className="hover:text-primary transition-colors">About Us</Link></li>
                                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            </ul>
                        </div>
                        <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
                            <h4 className="text-text-main dark:text-white font-bold">Ready to know more?</h4>
                            <Link to="/signup" className="w-full flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-text-main text-sm font-bold shadow-sm shadow-primary/50 hover:bg-primary/90 transition-colors">
                                Try for Free
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;
