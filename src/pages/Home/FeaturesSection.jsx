

const FeaturesSection = () => {
  return (
    <section className="w-full bg-white py-16 px-6 sm:px-12 md:py-24 lg:px-16 select-none font-sans">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        
        {/* LEFT COLUMN: Credit Score Card with Gradient Border */}
        <div className="flex justify-center lg:col-span-5 lg:justify-start">
          {/* Outer wrapper to create the slim gradient border matching the image */}
          <div className="p-[1.5px] rounded-[32px] bg-gradient-to-br from-orange-400 via-yellow-400 via-green-400 to-cyan-400 shadow-[0_20px_50px_rgba(0,0,0,0.04)] relative">
            
            {/* The Main White Card Body */}
            <div className="w-[340px] h-[340px] rounded-[31px] bg-white p-8 relative flex flex-col justify-between">
              
              {/* Floating Top-Right Blue Arrow Badge */}
              <div className="absolute -top-5 -right-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#00b2ff] to-[#0084ff] text-white shadow-[0_8px_20px_rgba(0,132,255,0.3)] z-20">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                </svg>
              </div>

              {/* Card Header Content */}
              <div className="text-center mt-2">
                <h3 className="text-[19px] font-black tracking-tight text-[#1e293b]">
                  Smart Monitoring
                </h3>
                <p className="text-[11px] font-bold text-slate-400 mt-0.5">
                  3 Bureau Active Shield®
                </p>
              </div>

              {/* Solid Green Gauge with Segment Gaps */}
              <div className="relative mx-auto flex h-[160px] w-[220px] items-center justify-center">
                <svg 
                  className="absolute inset-0 h-full w-full -rotate-[220deg] transform origin-center" 
                  viewBox="0 0 100 100"
                >
                  {/* Background Gray Track Base */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="transparent"
                    stroke="#f1f5f9"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="170 240"
                  />

                  {/* Active Solid Green Track with Dash Gaps cutting it into segments */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="transparent"
                    stroke="#00e676"
                    strokeWidth="4"
                    strokeLinecap="round"
                    // Fills the track and uses dasharray to create the 4 segmented sections cleanly
                    strokeDasharray="32 2 40 2 35 2 20 240"
                    strokeDashoffset="0"
                  />

                  {/* Indicator Dot anchored at the end of the green progress line */}
                  <g className="rotate-[138deg] origin-center">
                    <circle cx="88" cy="50" r="5" fill="#ffffff" stroke="#00e676" strokeWidth="3" />
                  </g>
                </svg>

                {/* Central Score Text Values */}
                <div className="z-10 text-center translate-y-4">
                  <h2 className="text-[56px] font-black leading-none tracking-tight text-[#1e293b]">
                    750
                  </h2>
                  <p className="mt-1 text-[11px] font-black uppercase tracking-[0.15em] text-[#00e676]">
                    Protected
                  </p>
                </div>

                {/* Min/Max Labels inside the chart area boundaries */}
                <div className="absolute -bottom-1 left-2 text-[11px] font-bold text-slate-400">300</div>
                <div className="absolute -bottom-1 right-2 text-[11px] font-bold text-slate-400">850</div>
              </div>

              {/* Bottom Updated Timestamp Signature */}
              <div className="text-center mb-1">
                <p className="text-[9px] font-bold tracking-wide text-slate-400 uppercase">
                  Real-Time Engine Active
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Informational Copy & Step Stack Rows */}
        <div className="lg:col-span-7">
          <div className="mb-8">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-2">
              How It Works
            </span>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Complete control over your financial safety
            </h2>
            <p className="mt-3 text-[14px] font-medium leading-relaxed text-slate-500">
              Getting started is easy. Secure your digital data and begin building your profile in minutes.
            </p>
          </div>

          {/* Feature List Cards Stack Matrix */}
          <div className="space-y-4">
            
            {/* Step 1 */}
            <div className="flex items-start gap-5 rounded-2xl bg-white p-5 border border-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.01)] transition-transform duration-200 hover:translate-x-1">
              <span className="text-xl font-black text-slate-900 leading-none pt-0.5 select-none w-4">
                1
              </span>
              <div>
                <h4 className="text-[14px] font-black text-slate-900 mb-0.5">Monitor Your Credit</h4>
                <p className="text-[13px] font-bold leading-relaxed text-slate-600">
                  Track reports and scores from all three bureaus. Stay informed about every important change affecting your credit profile.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-5 rounded-2xl bg-white p-5 border border-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.01)] transition-transform duration-200 hover:translate-x-1">
              <span className="text-xl font-black text-slate-900 leading-none pt-0.5 select-none w-4">
                2
              </span>
              <div>
                <h4 className="text-[14px] font-black text-slate-900 mb-0.5">Protect Your Identity</h4>
                <p className="text-[13px] font-bold leading-relaxed text-slate-600">
                  Receive alerts from dark web, SSN, and fraud monitoring systems. Stay steps ahead of potential security threats.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-5 rounded-2xl bg-white p-5 border border-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.01)] transition-transform duration-200 hover:translate-x-1">
              <span className="text-xl font-black text-slate-900 leading-none pt-0.5 select-none w-4">
                3
              </span>
              <div>
                <h4 className="text-[14px] font-black text-slate-900 mb-0.5">Build Better Credit</h4>
                <p className="text-[13px] font-bold leading-relaxed text-slate-600">
                  Use CreditBuilderIQ and ScoreCasterIQ tools to optimize your tracking strategy and improve your financial future.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;