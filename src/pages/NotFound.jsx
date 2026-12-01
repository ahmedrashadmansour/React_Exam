import { Link } from "react-router-dom";
import { Home, FileText, Frown } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center overflow-hidden bg-[#0B0B0C] px-4 py-16 text-center text-white sm:px-6 lg:px-8">
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Warm Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-80 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5A00]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Giant Gradient 404 Number */}
        <h1
          dir="ltr"
          className="select-none bg-gradient-to-b from-[#FF5A00] via-[#FF7A00] to-[#F59E0B] bg-clip-text text-[110px] font-black leading-none tracking-tight text-transparent sm:text-[148px]">
          404
        </h1>

        {/* Circular Sad Face Badge Matching Original Dot Positions */}
        <div className="relative my-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#FF6B00]/25 bg-[#241509]/80 shadow-inner">
          {/* Top-Right Bright Orange Dot */}
          <span aria-hidden="true" className="absolute -top-2 -right-2 h-3.5 w-3.5 rounded-full bg-[#FF5A00]" />
          {/* Bottom-Left Muted Amber Dot */}
          <span aria-hidden="true" className="absolute -bottom-1.5 -left-3 h-3 w-3 rounded-full bg-[#8A6514]" />
          <Frown className="h-10 w-10 text-[#FF6B00]" strokeWidth={2.2} />
        </div>

        {/* Main Message */}
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">عفواً! الصفحة غير موجودة</h2>

        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm md:text-base">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5A00] px-7 py-3 text-xs font-extrabold text-white shadow-lg shadow-[#FF5A00]/25 transition hover:bg-[#ff6a1a] sm:text-sm">
            <Home className="h-4 w-4" />
            <span>الذهاب للرئيسية</span>
          </Link>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#141417]/90 px-7 py-3 text-xs font-extrabold text-zinc-200 transition hover:border-zinc-700 hover:bg-[#1b1b20] hover:text-white sm:text-sm">
            <FileText className="h-4 w-4 text-zinc-400" />
            <span>تصفح المقالات</span>
          </Link>
        </div>

        {/* Divider & Helpful Quick Links */}
        <div className="mt-12 w-full max-w-md border-t border-zinc-800/80 pt-7">
          <p className="text-xs text-zinc-500">قد تجد هذه مفيدة:</p>

          <div className="mt-3 flex items-center justify-center gap-3 text-xs font-bold text-[#FF6B00] sm:text-sm">
            <Link to="/blog" className="transition hover:text-[#ff8a3d]">
              المدونة
            </Link>
            <span aria-hidden="true" className="text-zinc-600">
              •
            </span>
            <Link to="/about" className="transition hover:text-[#ff8a3d]">
              من نحن
            </Link>
            <span aria-hidden="true" className="text-zinc-600">
              •
            </span>
            <Link to="/privacy" className="transition hover:text-[#ff8a3d]">
              الخصوصية
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
