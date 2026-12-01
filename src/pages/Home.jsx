import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ChevronLeft,
  Info,
  Clock,
  Star,
  Newspaper,
  Users,
  FolderClosed,
  PenTool,
  Sun,
  User,
  Mountain,
  SlidersHorizontal,
  Settings,
  Aperture,
  Mail,
  CheckCircle2,
} from "lucide-react";
import postsData from "../data/posts.json";

const HERO_STATS = [
  {
    id: "articles",
    icon: Newspaper,
    value: "+50",
    label: "مقالة",
  },
  {
    id: "readers",
    icon: Users,
    value: "+10ألف",
    label: "قارئ",
  },
  {
    id: "categories",
    icon: FolderClosed,
    value: "4",
    label: "تصنيفات",
  },
  {
    id: "authors",
    icon: PenTool,
    value: "6",
    label: "كاتب",
  },
];

const CATEGORY_ICONS = {
  إضاءة: Sun,
  بورتريه: User,
  "مناظر طبيعية": Mountain,
  تقنيات: SlidersHorizontal,
  معدات: Settings,
};

const NEWSLETTER_AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
];

function formatArabicDate(dateStr) {
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

export default function Home() {
  const posts = Array.isArray(postsData?.posts) ? postsData.posts : [];
  const featuredPosts = posts.filter((post) => post.featured);
  const categories = [...new Set(posts.map((post) => post.category))];

  const latestPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="relative bg-[#0B0B0C] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-900 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5A00]/12 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-amber-500/8 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#FF5A00]/35 bg-[#1B120C]/90 px-5 py-2 text-xs font-bold text-[#FF7A2F] shadow-inner sm:text-sm">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#FF5A00]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A00]/70" />
            </span>
            <span>مرحباً بك في عدسة</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-6xl lg:text-[64px]">
            اكتشف <span className="text-[#FF5A00]">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#FF5A00] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#FF5A00]/25 transition hover:bg-[#ff6a1a]">
              <span>استكشف المقالات</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <Link
              to="/blog?category=تقنيات"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#141417]/90 px-6 py-3.5 text-sm font-bold text-zinc-200 transition hover:border-zinc-700 hover:bg-[#1b1b20] hover:text-white">
              <Info className="h-4 w-4 text-zinc-400" />
              <span>اعرف المزيد</span>
            </Link>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {HERO_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.id}
                  className="flex flex-col items-center justify-center rounded-3xl border border-zinc-800/90 bg-[#141417]/85 px-4 py-6 backdrop-blur-sm transition duration-300 hover:border-[#FF5A00]/40 hover:bg-[#18181c]">
                  <Icon className="mb-3 h-6 w-6 text-[#FF5A00]" strokeWidth={2.2} />
                  <span dir="ltr" className="text-2xl font-extrabold tracking-tight text-[#FF7A2F] sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs font-semibold text-zinc-400 sm:text-sm">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Posts Section (مقالات مختارة) */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5A00]/35 bg-[#1B120C] px-4 py-1.5 text-xs font-bold text-[#FF7A2F]">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
                <span className="h-1 w-1 rounded-full bg-[#FF5A00]/60" />
              </span>
              <span>مميز</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">مقالات مختارة</h2>
            <p className="mt-3 text-sm text-zinc-400 sm:text-base">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>

          <Link
            to="/blog"
            className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-[#FF5A00] px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-[#FF5A00]/20 transition hover:bg-[#ff6a1a]">
            <span>عرض الكل</span>
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-col gap-7">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="group grid overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#141416] transition duration-300 hover:border-[#FF5A00]/45 md:grid-cols-12">
              <Link to={`/blog/${post.slug}`} className="relative block min-h-[240px] overflow-hidden md:col-span-6 md:min-h-[310px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-extrabold text-white shadow-md">
                  <Star className="h-3 w-3 fill-white text-white" />
                  <span>مميز</span>
                </span>
              </Link>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
                <div>
                  <div className="mb-4 flex items-center gap-3 text-xs">
                    <span className="rounded-full border border-[#FF5A00]/30 bg-[#23150D] px-3 py-1 font-bold text-[#FF7A2F]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-zinc-500" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="text-xl font-extrabold leading-snug text-white transition group-hover:text-[#FF7A2F] sm:text-2xl">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
                </div>

                <div className="mt-8 flex items-center justify-between pt-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={post.author?.avatar}
                        alt={post.author?.name || "كاتب"}
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-zinc-800"
                      />
                      <span className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-full bg-[#FF5A00] ring-2 ring-[#141416]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white sm:text-sm">{post.author?.name}</p>
                      <p className="text-[11px] text-zinc-500">{formatArabicDate(post.date)}</p>
                    </div>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FF6B00] transition group-hover:-translate-x-1 hover:text-[#ff8533] sm:text-sm">
                    <span>اقرأ المقال</span>
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Explore by Topic / Categories Section (استكشف حسب الموضوع) */}
      <section className="border-t border-zinc-900 bg-[#0D0D0F] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5A00]/35 bg-[#1B120C] px-4 py-1.5 text-xs font-bold text-[#FF7A2F]">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
                <span className="h-1 w-1 rounded-full bg-[#FF5A00]/60" />
              </span>
              <span>التصنيفات</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">استكشف حسب الموضوع</h2>
            <p className="mt-3 text-sm text-zinc-400 sm:text-base">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const count = posts.filter((p) => p.category === category).length;
              const Icon = CATEGORY_ICONS[category] || Aperture;

              return (
                <Link
                  key={category}
                  to={`/blog?category=${encodeURIComponent(category)}`}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#141417] p-6 text-right transition duration-300 hover:-translate-y-0.5 hover:border-[#FF5A00]/50 hover:bg-[#18181c]">
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF5A00]/25 bg-[#23150D] text-[#FF6B00] transition duration-300 group-hover:bg-[#FF5A00] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={2.1} />
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-white transition group-hover:text-[#FF7A2F]">{category}</h3>
                    <p className="mt-1 text-xs font-medium text-zinc-400">{count} مقالة</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Articles Section (أحدث المقالات) */}
      <section className="border-t border-zinc-900 bg-[#0B0B0C] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">أحدث المقالات</h2>
              <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">محتوى جديد طازج من المطبعة</p>
            </div>

            <Link
              to="/blog"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#FF6B00] transition hover:text-[#ff8533]">
              <span>عرض جميع المقالات</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#141416] transition duration-300 hover:border-[#FF5A00]/45">
                <Link to={`/blog/${post.slug}`} className="relative block h-52 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-zinc-700/80 bg-[#121215]/90 px-3 py-1 text-xs font-bold text-zinc-200 backdrop-blur-sm">
                    {post.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-zinc-500" />
                        <span>{post.readTime}</span>
                      </span>
                      <span aria-hidden="true">•</span>
                      <span>{formatArabicDate(post.date)}</span>
                    </div>

                    <Link to={`/blog/${post.slug}`}>
                      <h3 className="text-lg font-extrabold leading-snug text-white transition group-hover:text-[#FF7A2F]">{post.title}</h3>
                    </Link>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">{post.excerpt}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.author?.avatar}
                        alt={post.author?.name || "كاتب"}
                        className="h-9 w-9 rounded-full object-cover ring-1 ring-zinc-700"
                      />
                      <div>
                        <p className="text-xs font-bold text-white">{post.author?.name}</p>
                        <p className="text-[11px] text-zinc-500">{post.author?.role || "مصور فوتوغرافي"}</p>
                      </div>
                    </div>

                    <Link
                      to={`/blog/${post.slug}`}
                      aria-label={`اقرأ ${post.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FF5A00]/30 bg-[#23150D] text-[#FF6B00] transition group-hover:bg-[#FF5A00] group-hover:text-white">
                      <ChevronLeft className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section Before Footer (اشترك في نشرتنا الإخبارية) */}
      <section className="border-t border-zinc-900 bg-[#0B0B0C] px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#121215] px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-52 w-[28rem] -translate-x-1/2 rounded-full bg-[#FF5A00]/10 blur-3xl"
          />

          <div className="relative z-10">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5A00] text-white shadow-lg shadow-[#FF5A00]/25">
              <Mail className="h-5 w-5" strokeWidth={2.2} />
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              اشترك في <span className="text-[#FF6B00]">نشرتنا الإخبارية</span>
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
            </p>

            {subscribed ? (
              <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-xs font-bold text-emerald-400 sm:text-sm">
                <CheckCircle2 className="h-4 w-4" />
                <span>تم اشتراكك في النشرة الإخبارية بنجاح!</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mx-auto mt-7 flex max-w-lg flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-[#FF5A00] px-7 py-3 text-xs font-extrabold text-white shadow-md shadow-[#FF5A00]/20 transition hover:bg-[#ff6a1a] sm:text-sm">
                  اشترك الآن
                </button>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="أدخل بريدك الإلكتروني"
                  className="flex-1 rounded-xl border border-zinc-800 bg-[#0B0B0D] px-4 py-3 text-right text-xs text-white placeholder-zinc-500 transition focus:border-[#FF5A00] focus:outline-none sm:text-sm"
                />
              </form>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-400">
              <div className="flex -space-x-2 space-x-reverse">
                {NEWSLETTER_AVATARS.map((src, idx) => (
                  <img key={idx} src={src} alt="" aria-hidden="true" className="h-6 w-6 rounded-full object-cover ring-2 ring-[#121215]" />
                ))}
              </div>

              <span>
                انضم لـ <strong className="font-extrabold text-white">+10,000</strong> مصور
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                •
              </span>
              <span>بدون إزعاج</span>
              <span aria-hidden="true" className="text-zinc-600">
                •
              </span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
