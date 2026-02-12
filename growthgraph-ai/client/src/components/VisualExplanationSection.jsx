import React from 'react';

const VisualExplanationSection = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-black">
            <div className="container px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT: Text */}
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                            Static resumes hide your evolution. <br />
                            <span className="text-slate-500">Skill lists lack direction.</span>
                        </h2>
                        <p className="text-lg text-slate-400 font-light leading-relaxed max-w-md">
                            Most people don’t know their learning identity. Without data, career growth is just guessing.
                        </p>
                    </div>

                    {/* RIGHT: Visual Illustration */}
                    <div className="relative group">
                        {/* Abstract "Growth Graph" Graphic */}
                        <div className="relative w-full aspect-square max-w-md mx-auto bg-slate-900/50 rounded-full border border-white/5 p-8 flex items-center justify-center shadow-2xl">
                            {/* Orbital Rings */}
                            <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_30s_linear_infinite]" />
                            <div className="absolute inset-8 border border-white/5 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
                            <div className="absolute inset-20 border border-violet-500/20 rounded-full animate-pulse-slow" />

                            {/* Central Nodes */}
                            <div className="relative z-10 grid grid-cols-2 gap-4">
                                <div className="w-16 h-16 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center backdrop-blur-md">
                                    <div className="w-2 h-2 bg-violet-400 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
                                </div>
                                <div className="w-16 h-16 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center backdrop-blur-md translate-y-4">
                                    <div className="w-2 h-2 bg-indigo-400 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                                </div>
                                <div className="w-16 h-16 rounded-xl bg-fuchsia-600/20 border border-fuchsia-500/40 flex items-center justify-center backdrop-blur-md -translate-y-2">
                                    <div className="w-2 h-2 bg-fuchsia-400 rounded-full shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
                                </div>
                                <div className="w-16 h-16 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center backdrop-blur-md translate-y-2">
                                    <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                                </div>
                            </div>

                            {/* Connecting Lines (CSS Pseudo-elements simulated) */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent rotate-45 transform" />
                                <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent -rotate-45 transform absolute" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisualExplanationSection;
