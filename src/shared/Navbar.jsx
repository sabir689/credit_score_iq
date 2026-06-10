import { Link } from 'react-router';
import logo from '../assets/logo.png'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white h-[76px] flex items-center shadow-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-12">

        {/* Logo Section */}
        <div className="flex items-center">
          <a href="/">

            <img
              src={logo}
              alt="IdentityIQ Logo"
              className="h-16 w-auto object-contain"
            />
          </a>
        </div>

        {/* CTA Button Section */}
        <div>
          <Link
            to="/signup"
            className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-[#008cff] px-6 text-[13px] font-extrabold uppercase tracking-wide text-white shadow-[0_4px_14px_rgba(0,140,255,0.4)] transition-all duration-200 hover:bg-[#0077d6] active:scale-[0.98]"
          >
            Start Your Trial For $1
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;