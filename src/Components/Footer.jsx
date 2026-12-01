import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, CheckCircle2, Globe, Share2, Video, Code2 } from "lucide-react";
import postsData from "../data/posts.json";

/*const AVATAR_STACK = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
];
*/
const CATEGORIES = ["إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات"];

export default function Footer() {
  const posts = Array.isArray(postsData?.posts) ? postsData.posts : [];

  const [footerEmail, setFooterEmail] = useState("");
  const [footerSubscribed, setFooterSubscribed] = useState(false);

  const handleFooterSubmit = (e) => {
    e.preventDefault();
    if (!footerEmail.trim()) return;
    setFooterSubscribed(true);
    setFooterEmail("");
  };

  return (
    <footer className="border-t border-zinc-900 bg-[#09090B] text-white">
      {/* Main 4-Column Footer Links & Stay Informed */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Info & Socials */}
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5A00] text-lg font-black text-white shadow-md shadow-[#FF5A00]/20">
                ع
              </span>
              <span className="text-xl font-extrabold text-white">عدسة</span>
            </Link>

            <p className="max-w-xs text-xs leading-relaxed text-zinc-400 sm:text-sm">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="فيديو"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#141417] text-zinc-400 transition hover:border-[#FF5A00]/50 hover:text-white">
                <Video className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="شبكة التواصل"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#141417] text-zinc-400 transition hover:border-[#FF5A00]/50 hover:text-white">
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="المشاريع البرمجية"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#141417] text-zinc-400 transition hover:border-[#FF5A00]/50 hover:text-white">
                <Code2 className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="مشاركة"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#141417] text-zinc-400 transition hover:border-[#FF5A00]/50 hover:text-white">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: استكشف */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 inline-flex items-center gap-2 text-sm font-extrabold text-white">
              <span className="h-0.5 w-4 rounded-full bg-[#FF5A00]" />
              <span>استكشف</span>
            </h3>
            <ul className="space-y-3 text-xs text-zinc-400 sm:text-sm">
              <li>
                <Link to="/" className="transition hover:text-[#FF6B00]">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition hover:text-[#FF6B00]">
                  المدونة
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#FF6B00]">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: التصنيفات */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 inline-flex items-center gap-2 text-sm font-extrabold text-white">
              <span className="h-0.5 w-4 rounded-full bg-[#FF5A00]" />
              <span>التصنيفات</span>
            </h3>
            <ul className="space-y-3 text-xs text-zinc-400 sm:text-sm">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link to={`/blog?category=${encodeURIComponent(category)}`} className="transition hover:text-[#FF6B00]">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: ابقى على اطلاع */}
          <div className="lg:col-span-4">
            <h3 className="mb-3 inline-flex items-center gap-2 text-sm font-extrabold text-white">
              <span className="h-0.5 w-4 rounded-full bg-[#FF5A00]" />
              <span>ابقى على اطلاع</span>
            </h3>
            <p className="mb-4 text-xs leading-relaxed text-zinc-400">
              اشترك للحصول على أحدث المقالات ({posts.length} مقال متاح) والتحديثات.
            </p>

            {footerSubscribed ? (
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>شكراً لاشتراكك معنا!</span>
              </div>
            ) : (
              <form onSubmit={handleFooterSubmit} className="space-y-2.5">
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="أدخل بريدك الإلكتروني"
                  className="w-full rounded-xl border border-zinc-800 bg-[#141417] px-4 py-2.5 text-right text-xs text-white placeholder-zinc-500 transition focus:border-[#FF5A00] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#FF5A00] py-2.5 text-xs font-extrabold text-white shadow-md shadow-[#FF5A00]/20 transition hover:bg-[#ff6a1a] sm:text-sm">
                  اشترك
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Strip */}
      <div className="border-t border-zinc-900/90 bg-[#070709]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-[#FF6B00]" />
            <p>© 2026 عدسة. صُنع بكل ❤️ جميع الحقوق محفوظة.</p>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition hover:text-zinc-300">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="transition hover:text-zinc-300">
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
