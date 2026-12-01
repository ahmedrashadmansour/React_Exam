import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";

function AdasaApertureLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="24" r="21" stroke="#F59E0B" strokeWidth="2.4" />
      <circle cx="24" cy="24" r="15.5" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.65" />
      {/* Aperture blades */}
      <path d="M24 9.5L32.8 14.6L26.2 18.4L24 9.5Z" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M36.5 16.7L36.5 26.9L29.9 23.1L36.5 16.7Z" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M36.5 31.3L27.7 36.4L27.7 28.8L36.5 31.3Z" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M24 38.5L15.2 33.4L21.8 29.6L24 38.5Z" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M11.5 31.3L11.5 21.1L18.1 24.9L11.5 31.3Z" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M11.5 16.7L20.3 11.6L20.3 19.2L11.5 16.7Z" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="4.5" stroke="#F59E0B" strokeWidth="1.6" />
    </svg>
  );
}

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const navItemClass = ({ isActive }) =>
    `rounded-full px-5 py-2 text-sm font-bold transition duration-200 ${
      isActive ? "bg-[#FF5A00] text-white shadow-sm" : "text-zinc-400 hover:text-zinc-100"
    }`;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchValue.trim();
    if (trimmed) {
      navigate(`/blog?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/blog");
    }
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-900 bg-[#0B0B0C]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Right Side (RTL start): Brand Logo + Subtitle */}
        <Link to="/" className="group flex items-center gap-3">
          <AdasaApertureLogo />
          <div className="flex flex-col text-right leading-tight">
            <span className="text-xl font-extrabold tracking-tight text-white transition group-hover:text-amber-400">عدسة</span>
            <span className="text-[11px] font-medium text-amber-500/80">عالم التصوير الفوتوغرافي</span>
          </div>
        </Link>

        {/* Center / Middle-Right: Pill Nav Container */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-1 rounded-full border border-zinc-800/90 bg-[#141416] p-1.5 md:flex">
          <NavLink to="/" end className={navItemClass}>
            الرئيسية
          </NavLink>
          <NavLink to="/blog" className={navItemClass}>
            المدونة
          </NavLink>
          <NavLink to="/about" className={navItemClass}>
            من نحن
          </NavLink>
        </nav>

        {/* Left Side (RTL end): Search Icon + Primary CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="بحث في المدونة"
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition hover:bg-zinc-900 hover:text-white">
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          <Link
            to="/blog"
            className="rounded-full bg-[#FF5A00] px-6 py-2.5 text-sm font-extrabold text-white shadow-md shadow-[#FF5A00]/20 transition hover:bg-[#ff6a1a]">
            ابدأ القراءة
          </Link>
        </div>
      </div>

      {/* Expandable Search Bar when Search Icon is Clicked */}
      {searchOpen && (
        <div className="border-t border-zinc-800/80 bg-[#111113] px-4 py-3 sm:px-6 lg:px-8">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-3xl items-center gap-2">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="ابحث عن مقال أو تقنية تصوير..."
              autoFocus
              className="flex-1 rounded-full border border-zinc-700 bg-zinc-950 px-5 py-2 text-sm text-white placeholder-zinc-500 focus:border-[#FF5A00] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#FF5A00] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#ff6a1a]">
              بحث
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
