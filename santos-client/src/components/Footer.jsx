const Footer = () => {
  return (
    <footer className="bg-[#fdf6ed] border-t border-[#e5e0d4]">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="text-center md:text-left">
          <p className="text-sm text-zinc-700 font-medium">
            Jhayann's Portfolio
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            Simple thoughts, articles, and ideas shared online.
          </p>
        </div>

        <div className="text-sm text-zinc-600 text-center">
          <p>Contact: santosjad@students.national-u.edu.ph</p>
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} All rights reserved
        </p>

      </div>
    </footer>
  );
};

export default Footer;