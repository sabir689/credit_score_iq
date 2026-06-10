import { Link } from "react-router";


const HeroBanner = () => {
    const radius = 42;
    const circumference = 2 * Math.PI * radius; // ~263.89

    const strokeLength = 31;
    const gapLength = 2;

    return (
        <div className="w-full bg-white px-0 py-0 sm:px-4 sm:py-6 md:px-12">
            {/* Main Banner Card */}
            <div
                className="relative mx-auto max-w-7xl overflow-hidden rounded-none sm:rounded-4xl bg-cover bg-center bg-no-repeat py-16 px-6 sm:px-12 md:py-24 lg:px-16"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.96) 35%, rgba(15, 23, 42, 0.5) 100%), url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1600')`
                }}
            >
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">

                    {/* Left Text Column */}
                    <div className="z-10 text-white lg:col-span-7 xl:col-span-7">

                        {/* Main Title */}
                        <h1 className="max-w-2xl text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl md:text-[50px]">
                            Protect Your Identity.<br />
                            Build Better Credit.
                        </h1>

                        {/* Subheading */}
                        <p className="mt-4 max-w-xl text-base sm:text-lg text-gray-300 font-normal leading-relaxed">
                            Credit monitoring, identity theft protection, dark web monitoring, and credit-building tools in one platform.
                        </p>

                        {/* Highlights (3-4 only) */}
                        <ul className="mt-6 space-y-2.5 text-sm font-semibold tracking-wide text-[#38bdf8]">
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                                3 Bureau Credit Reports & Scores
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                                Dark Web Monitoring
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                                Up to $1 Million Stolen Funds Reimbursement
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                                CreditBuilderIQ Tools
                            </li>
                        </ul>

                        {/* CTA Buttons */}
                        <div className="mt-8 flex flex-wrap gap-4">
                            {/* First Button */}
                            <Link
                                to="/signup"
                                className="inline-flex h-11.5 items-center justify-center rounded-[10px] bg-[#008cff] px-8 text-[13px] font-extrabold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(0,140,255,0.4)] transition-all duration-200 hover:bg-[#0077d6] active:scale-[0.98]"
                            >
                                Start Your Trial For $1
                            </Link>

                            {/* Second Button */}
                            <Link
                                to="/signup"
                                className="inline-flex h-11.5 items-center justify-center rounded-[10px] border-2 border-white/80 px-8 text-[13px] font-extrabold uppercase tracking-wider text-white transition-all duration-200 hover:bg-white/10 active:scale-[0.98]"
                            >
                                Get Protected Today
                            </Link>
                        </div>
                    </div>

                    {/* Right Visual Column - Pixel-Perfect Geometric 6-Segment Circle */}
                    <div className="z-10 flex justify-center lg:col-span-5 lg:justify-end xl:col-span-5">
                        <div className="relative flex h-80 w-[320px] flex-col items-center justify-center">

                            {/* Main SVG Container */}
                            <svg
                                className="absolute inset-0 h-full w-full rotate-[-224deg] transform origin-center"
                                viewBox="0 0 100 100"
                            >
                                {/* 1. Red Segment (Poor) */}
                                <circle
                                    cx="50" cy="50" r={radius} fill="transparent" stroke="#f44336" strokeWidth="4" strokeLinecap="round"
                                    strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                                    strokeDashoffset={0}
                                />

                                {/* 2. Deep Orange Segment */}
                                <circle
                                    cx="50" cy="50" r={radius} fill="transparent" stroke="#ff7043" strokeWidth="4" strokeLinecap="round"
                                    strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                                    strokeDashoffset={-(strokeLength + gapLength)}
                                />

                                {/* 3. Yellow Segment */}
                                <circle
                                    cx="50" cy="50" r={radius} fill="transparent" stroke="#ffb300" strokeWidth="4" strokeLinecap="round"
                                    strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                                    strokeDashoffset={-((strokeLength + gapLength) * 2)}
                                />

                                {/* 4. Light Green Segment */}
                                <circle
                                    cx="50" cy="50" r={radius} fill="transparent" stroke="#a3e635" strokeWidth="4" strokeLinecap="round"
                                    strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                                    strokeDashoffset={-((strokeLength + gapLength) * 3)}
                                />

                                {/* 5. Bright Green Segment */}
                                <circle
                                    cx="50" cy="50" r={radius} fill="transparent" stroke="#00c853" strokeWidth="4" strokeLinecap="round"
                                    strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                                    strokeDashoffset={-((strokeLength + gapLength) * 4)}
                                />

                                {/* 6. Cyan/Teal End Segment (Excellent) */}
                                <circle
                                    cx="50" cy="50" r={radius} fill="transparent" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round"
                                    strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                                    strokeDashoffset={-((strokeLength + gapLength) * 5)}
                                />

                                {/* Target Pointer Indicator Node */}
                                <g className="rotate-136 origin-center">
                                    <circle cx="92" cy="50" r="4.5" fill="#00c853" />
                                    <circle cx="92" cy="50" r="3" fill="#ffffff" />
                                    <circle cx="92" cy="50" r="1.5" fill="#00c853" />
                                </g>
                            </svg>

                            {/* Central Text Metrics */}
                            <div className="z-10 text-center select-none -translate-y-1">
                                <p className="text-[66px] font-light leading-none tracking-tight text-white font-sans">
                                    724
                                </p>
                                <p className="mt-3 text-[13px] font-black uppercase tracking-widest text-[#00c853]">
                                    Good
                                </p>
                            </div>

                            {/* Lower Scale Limits */}
                            <div className="absolute bottom-10 flex w-full justify-between px-15.5 text-[12px] font-bold text-gray-400">
                                <span>300</span>
                                <span>850</span>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HeroBanner;