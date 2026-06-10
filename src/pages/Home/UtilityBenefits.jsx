
import { 
  ShieldAlert, 
  UserX, 
  Search, 
  Wallet, 
  MapPin, 
  FileCheck 
} from 'lucide-react';

export default function AdditionalBenefits() {
  const benefits = [
    { name: 'Opt-out IQ (Junk Mail & Do Not Call List)', icon: <UserX className="w-5 h-5" /> },
    { name: 'Application Monitoring Alerts', icon: <ShieldAlert className="w-5 h-5" /> },
    { name: 'Checking Account Report', icon: <FileCheck className="w-5 h-5" /> },
    { name: 'Lost Wallet Assistance', icon: <Wallet className="w-5 h-5" /> },
    { name: 'Address Change Monitoring', icon: <MapPin className="w-5 h-5" /> },
    { name: 'Fraud Restoration Services', icon: <Search className="w-5 h-5" /> },
  ];

  return (
    <section className="bg-white text-black py-16 px-4 font-sans text-center overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <span className="text-sm font-bold uppercase tracking-widest opacity-60 block mb-2">
          Extra Benefits
        </span>
        <h2 className="text-2xl md:text-2xl lg:text-3xl font-extrabold text-black mb-4 tracking-tight">
          Comprehensive tools for total security coverage
        </h2>
        <p className="text-xs md:text-sm opacity-75 max-w-2xl mx-auto leading-relaxed mb-10 px-4">
          Go beyond basic credit monitoring. Take advantage of an all-inclusive suite of extra features built to wipe out clutter and catch malicious applications early.
        </p>

        {/* Slider / Wrapped Grid Section */}
        <div 
          className="
            flex gap-3 px-4 pb-4 mx-auto max-w-3xl
            overflow-x-auto snap-x snap-mandatory scrollbar-none
            md:flex-wrap md:justify-center md:overflow-visible md:px-0 md:pb-0
          "
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {benefits.map((item, index) => (
            <div 
              key={index} 
              className="
                flex items-center gap-3 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-slate-100 
                hover:shadow-md transition-shadow duration-200 
                shrink-0 snap-center
                md:shrink md:snap-align-none
              "
            >
              {/* Icon Container */}
              <div className="p-1.5 bg-slate-800 rounded-lg text-white flex items-center justify-center">
                {item.icon}
              </div>
              {/* Label */}
              <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}