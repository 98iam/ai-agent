import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { search } from '../services/searchService';

const SearchPage = () => {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    // Auto-search on mount to simulate the prototype state
    useEffect(() => {
        const performSearch = async () => {
            setLoading(true);
            const data = await search("Explain the impact of solid-state batteries on EV range.");
            setResult(data);
            setLoading(false);
        };
        performSearch();
    }, []);

    return (
        <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-text-main dark:text-white">
            {/* Left Sidebar */}
            <aside className="w-16 lg:w-64 bg-surface-light dark:bg-surface-dark border-r border-gray-200 dark:border-white/10 flex flex-col justify-between shrink-0 transition-all duration-300">
                <div className="flex flex-col h-full p-4">
                    <div className="flex items-center gap-3 px-2 mb-8">
                        <Link to="/" className="size-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-background-dark" style={{fontSize: '20px'}}>bolt</span>
                        </Link>
                        <Link to="/" className="text-xl font-bold tracking-tight hidden lg:block text-text-main dark:text-white">Nexus</Link>
                    </div>
                    <nav className="flex flex-col gap-2 flex-1">
                        <button className="flex items-center gap-3 px-3 py-3 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 group transition-all shadow-sm">
                            <span className="material-symbols-outlined text-primary" style={{fontSize: '24px'}}>add</span>
                            <span className="text-sm font-medium hidden lg:block text-text-main dark:text-white">New Thread</span>
                        </button>
                        <div className="mt-4 flex flex-col gap-1">
                            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary-dark dark:text-primary">
                                <span className="material-symbols-outlined" style={{fontSize: '20px'}}>search</span>
                                <span className="text-sm font-medium hidden lg:block">Search</span>
                            </div>
                            <Link to="/labs" className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-muted hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                                <span className="material-symbols-outlined" style={{fontSize: '20px'}}>science</span>
                                <span className="text-sm font-medium hidden lg:block">Labs</span>
                            </Link>
                        </div>
                    </nav>
                    <div className="flex flex-col gap-2 mt-auto">
                        <div className="flex items-center gap-3 px-3 py-2 mt-2 border-t border-gray-100 dark:border-white/10 pt-4">
                            <div className="size-8 rounded-full bg-cover bg-center bg-gray-300" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC05zhB7AzMt47yJXkOjkArHF-Cndw7MGBLQOaemXkH3b2tcROIzFSgbygf0hbol4jkTx4Dn87K4Ex-IVFKJf5t0q2yu6lH7Edn2KicHVF0VOUTES51ae9qIzycGCh8GJauPirE8y-80jKElnNsHJjTMq4KIk5YwiARSprQ7DUAJAuS63atIbiyl-26IcQlcrTlJUhaXgz_tO3iv2LT6HkLD2lHpteExb-2cwkVfkJQ8AV-6f4sPu2qCOR2Q8LX_FBobh1f67_1S1Y')"}}></div>
                            <div className="flex flex-col hidden lg:block">
                                <p className="text-xs font-bold text-text-main dark:text-white">Alex Designer</p>
                                <p className="text-[10px] text-text-muted">Pro Plan</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
            {/* Main Content Area */}
            <main className="flex-1 flex flex-col relative overflow-hidden h-full">
                <div className="flex-1 overflow-y-auto scrollbar-hide pb-32">
                    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 md:py-12">
                        <div className="mb-8">
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-text-main dark:text-white mb-6">
                                Explain the impact of solid-state batteries on EV range.
                            </h1>
                            {loading ? (
                                <div className="text-text-muted">Analyzing sources...</div>
                            ) : result ? (
                                <>
                                    <div className="flex flex-col gap-3 mb-8">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="material-symbols-outlined text-text-muted" style={{fontSize: '20px'}}>manage_search</span>
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted">Sources</h3>
                                        </div>
                                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                            {result.sources.map((source, index) => (
                                                <div key={index} className="shrink-0 group flex flex-col w-36 p-3 rounded-lg bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-white/10 hover:border-primary/50 transition-all cursor-pointer">
                                                    <div className="text-xs text-text-muted mb-2 truncate">{source.source}</div>
                                                    <div className="text-sm font-medium leading-tight line-clamp-2 group-hover:text-primary transition-colors">{source.title}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Answer Section */}
                                    <div className="relative">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="material-symbols-outlined text-primary" style={{fontSize: '24px'}}>smart_toy</span>
                                            <h3 className="text-lg font-bold text-text-main dark:text-white">Answer</h3>
                                        </div>
                                        <div className="markdown-content text-text-main dark:text-gray-200 font-body text-base md:text-lg whitespace-pre-line">
                                            {/* We use whitespace-pre-line to respect newlines from the mock data, but for rich formatting normally we'd use a markdown parser */}
                                            {/* The mock data had HTML-like structure in the prototype but passed as string in JSON?
                                                The prototype used raw HTML. To keep it simple and safe for now without a markdown library,
                                                I will render the text. But the prototype had <ul>.
                                                I will parse the specific structure from the mock service for now or just dangerouslySetInnerHTML if I trust it (it is my own mock).
                                                For this step, since the mock in searchService returns a string with some markdown-like syntax,
                                                and the original had HTML structure, let's just dangerouslySetInnerHTML to match the exact prototype feel for now,
                                                treating the mock answer as HTML.
                                            */}
                                             {/* Wait, the mock data in searchService.js I wrote earlier is text with *markdown* syntax.
                                                The original prototype had hardcoded JSX.
                                                To faithfully reproduce the prototype, I should probably render the hardcoded JSX structure here directly
                                                OR parse the mock data.
                                                Let's stick to the prototype's hardcoded JSX content for the 'result' part to be pixel perfect,
                                                and ignore the mock data's exact text for a moment?
                                                No, the plan said "Connect it to the searchService mock".
                                                So I will render the mock data. The mock data I wrote has markdown lists.
                                                I'll just render it as text for now to avoid complexity, or use a simple split.
                                            */}
                                            <div dangerouslySetInnerHTML={{ __html: result.answer.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\* (.*?)(<br\/>|$)/g, '<li>$1</li>') }} />
                                        </div>
                                        {/* Action Bar */}
                                        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-gray-100 dark:border-white/10">
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-white/5 hover:text-text-main transition-colors">
                                                <span className="material-symbols-outlined" style={{fontSize: '16px'}}>content_copy</span> Copy
                                            </button>
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-white/5 hover:text-text-main transition-colors">
                                                <span className="material-symbols-outlined" style={{fontSize: '16px'}}>refresh</span> Regenerate
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : null}
                        </div>
                    </div>
                </div>
                {/* Sticky Bottom Input Area */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-10 pb-6 px-4 md:px-8 pointer-events-none flex justify-center">
                    <div className="w-full max-w-3xl pointer-events-auto">
                        <div className="relative group rounded-xl shadow-soft bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-white/10 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                            <div className="flex items-center p-2">
                                <button className="p-2 rounded-lg text-text-muted hover:bg-gray-100 dark:hover:bg-white/5 transition-colors" title="Attach">
                                    <span className="material-symbols-outlined" style={{fontSize: '22px'}}>attach_file</span>
                                </button>
                                <input className="w-full bg-transparent border-none focus:ring-0 text-text-main dark:text-white placeholder-text-muted text-base px-3 py-2 font-display" placeholder="Ask a follow up..." type="text" />
                                <button className="p-2 rounded-lg bg-primary text-black hover:bg-primary-dark transition-colors shadow-glow flex items-center justify-center">
                                    <span className="material-symbols-outlined" style={{fontSize: '20px'}}>arrow_upward</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            {/* Right Sidebar (Optional Context) */}
            <aside className="hidden xl:flex w-80 bg-surface-light dark:bg-surface-dark border-l border-gray-200 dark:border-white/10 flex-col p-4 shrink-0 overflow-y-auto">
                <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-4">Visual Context</h3>
                <div className="flex flex-col gap-4">
                    <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-black/20">
                        <div className="h-40 bg-cover bg-center relative" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAu4AqRpaOTi9H1RR66MlFWq8e1Ry8qKi2cW-ZfaEGukp6H18x1TH0XvWgvRmGzdmf0xpiaUIi6tbibrYNFlmgZPTxqQvxXPDI1CGpa-sopOlIxdGRrdsU1lpYzwLCLxezy4LtUGQ5jlbC1wTKP8sSkJZ6Aypx9wJEEFzbBQIHd5v0jhbY1d_VfhSQ5MTAu09_2r1gQuOnF-CUstg1eKP6jaTBd1VtVnxYlrNgM8hgoRTOQm3QBHbiR-ic36rENNV5j8EzuqL6So7k')"}}></div>
                        <div className="p-3">
                            <p className="text-xs font-medium text-text-muted mb-1">Diagram</p>
                            <p className="text-sm font-semibold text-text-main dark:text-white">Structure of solid-state electrolyte</p>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default SearchPage;
