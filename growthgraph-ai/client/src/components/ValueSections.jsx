import React from 'react';

export const DifferentiationSection = () => {
    return (
        <section className="py-24 bg-white/5 border-y border-white/5">
            <div className="container px-4 md:px-6">
                <div className="max-w-4xl mx-auto text-center space-y-12">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                        This Is <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">Not</span> Another <br /> Resume Builder.
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        {/* Negatives */}
                        <div className="space-y-4 p-8 rounded-3xl bg-black/40 border border-white/5">
                            <div className="flex items-center gap-3 text-slate-500">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                <span className="font-medium line-through">Not a template generator</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-500">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                <span className="font-medium line-through">Not a generic career quiz</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-500">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                <span className="font-medium line-through">Not static advice</span>
                            </div>
                        </div>

                        {/* Positives */}
                        <div className="space-y-4 p-8 rounded-3xl bg-violet-900/10 border border-violet-500/20">
                            <div className="flex items-center gap-3 text-white">
                                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                <span className="font-bold">AI-Powered Identity Intelligence</span>
                            </div>
                            <div className="flex items-center gap-3 text-white">
                                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                <span className="font-bold">Structured Skill Gap Analysis</span>
                            </div>
                            <div className="flex items-center gap-3 text-white">
                                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                <span className="font-bold">Strategic Growth Recommendations</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export const FinalCTASection = () => {
    return (
        <section className="py-32 relative overflow-hidden text-center">
            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center space-y-8">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
                    Ready to Discover <br /> Your Growth Pattern?
                </h2>

                <button
                    onClick={() => document.getElementById('analyze-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="group relative inline-flex h-16 items-center justify-center overflow-hidden rounded-full bg-white text-black px-10 text-lg font-bold tracking-tight shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] cursor-pointer"
                >
                    Start Your Analysis
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-2 transition-transform group-hover:translate-x-1">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                    </svg>
                </button>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
                    Takes less than 60 seconds
                </p>
            </div>

            {/* Ambient Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
        </section>
    );
}
