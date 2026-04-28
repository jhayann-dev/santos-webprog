import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#fdf6ed] shadow-md border-b border-[#e5e0d4]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="ml-8">
        <Link to="/" className="flex items-center gap-3">
          
          <img
            src="/assets/Logo.png"
            alt="JS Logo"
            className="h-12 w-auto"
          />

          {/* Text beside logo */}
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-zinc-900">
              Jhayann's
            </span>
            <span className="text-[11px] uppercase tracking-widest text-zinc-500">
              Portfolio
            </span>
          </div>

        </Link>
      </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-medium text-zinc-800">
          <Link
            to="/"
            className="px-3 py-2 rounded-md hover:bg-[#f3e4d1] transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="px-3 py-2 rounded-md hover:bg-[#f3e4d1] transition-colors duration-200"
          >
            About
          </Link>
          <Link
            to="/articles"
            className="px-3 py-2 rounded-md hover:bg-[#f3e4d1] transition-colors duration-200"
          >
            Articles
          </Link>
          <Link
            to="/auth/signin"
            className="px-3 py-2 rounded-md hover:bg-[#f3e4d1]"
          >
            Sign In
          </Link>
          <Link
            to="/auth/signup"
            className="px-4 py-2 rounded-md bg-zinc-900 text-white hover:bg-zinc-800 transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="text-zinc-800 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#fdf6ed] border-t border-[#e5e0d4] shadow-inner px-6 py-4 space-y-3 rounded-b-md animate-slide-down">
          <Link
            to="/"
            className="block px-3 py-2 rounded-md hover:bg-[#f3e4d1] transition-colors duration-200"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block px-3 py-2 rounded-md hover:bg-[#f3e4d1] transition-colors duration-200"
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <Link
            to="/articles"
            className="block px-3 py-2 rounded-md hover:bg-[#f3e4d1] transition-colors duration-200"
            onClick={() => setOpen(false)}
          >
            Articles
          </Link>
          <Link
            to="/auth/signin"
            className="block px-3 py-2 rounded-md hover:bg-[#f3e4d1]"
            onClick={() => setOpen(false)}
          >
            Sign In
          </Link>
          <Link
            to="/auth/signup"
            className="block px-3 py-2 rounded-md bg-zinc-900 text-white hover:bg-zinc-800"
            onClick={() => setOpen(false)}
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;