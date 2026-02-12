import React from 'react';

const Step = ({ number, title, description }) => (
    <div className="flex flex-col items-center text-center space-y-4 relative z-10 group">
        <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center shadow-2xl group-hover:border-violet-500/50 group-hover:scale-110 transition-all duration-300">
            <span className="text-2xl font-black text-white">{number}</span>
        </div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-slate-400 text-sm font-light max-w-xs leading-relaxed">
            {description}
        </p>
    </div>
);

const HowItWorksSection = () => {
    return (
        <section className="py-32 relative">
            <div className="container px-4 md:px-6 relative z-10">
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent -z-10" />

                    <Step
                        number="1"
                        title="Input Your Journey"
                        description="Share your skills, projects, and goals in our high-signal structural form."
                    />
                    <Step
                        number="2"
                        title="AI Detects Patterns"
                        description="Our engine analyzes your data against thousands of successful engineering trajectories."
                    />
                    <Step
                        number="3"
                        title="Receive Evolution Map"
                        description="Get your archetype, gaps, and specific strategic moves instantly."
                    />
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
