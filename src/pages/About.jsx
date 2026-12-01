import { Link } from "react-router-dom";
import { Users, Newspaper, PenTool, BookOpen, Target, Zap, Handshake, RefreshCw, Check, Mail } from "lucide-react";
import postsData from "../data/posts.json";

const ABOUT_STATS = [
  {
    id: "readers",
    icon: Users,
    value: "+2 مليون",
    label: "قارئ شهرياً",
  },
  {
    id: "articles",
    icon: Newspaper,
    value: "+500",
    label: "مقالة منشورة",
  },
  {
    id: "experts",
    icon: PenTool,
    value: "+50",
    label: "كاتب خبير",
  },
  {
    id: "topics",
    icon: BookOpen,
    value: "+15",
    label: "تصنيف",
  },
];

const CORE_VALUES = [
  {
    id: "quality",
    icon: Target,
    title: "الجودة أولاً",
    description: "محتوى مدروس ومكتوب بخبرة",
  },
  {
    id: "practical",
    icon: Zap,
    title: "تركيز عملي",
    description: "أمثلة واقعية يمكنك تطبيقها اليوم",
  },
  {
    id: "community",
    icon: Handshake,
    title: "المجتمع",
    description: "تعلم مع آلاف المصورين",
  },
  {
    id: "updated",
    icon: RefreshCw,
    title: "دائماً محدث",
    description: "أحدث الاتجاهات وأفضل الممارسات",
  },
];

const EXTRA_WRITERS = [
  {
    name: "سالم أحمد",
    role: "مصور محترف",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop",
  },
  {
    name: "محمد علي",
    role: "مصور بورتريه",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&h=240&fit=crop",
  },
  {
    name: "إبراهيم حسن",
    role: "مصور طبيعة",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=240&h=240&fit=crop",
  },
  {
    name: "داود خالد",
    role: "مدرب تصوير",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=240&h=240&fit=crop",
  },
  {
    name: "ليث محمود",
    role: "فنان بصري",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=240&h=240&fit=crop",
  },
  {
    name: "جمال عبدالله",
    role: "مصور ومراجع تقني",
    avatar: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=240&h=240&fit=crop",
  },
  {
    name: "خالد الفيصل",
    role: "مصور فلكي",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&h=240&fit=crop",
  },
  {
    name: "نادر سعيد",
    role: "مصور شوارع",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=240&h=240&fit=crop",
  },
  {
    name: "هاني الشمري",
    role: "مصور طعام",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&h=240&fit=crop",
  },
  {
    name: "عمر الراشد",
    role: "مصور حياة برية",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&h=240&fit=crop",
  },
  {
    name: "فارس العلي",
    role: "فنان فوتوغرافي",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=240&h=240&fit=crop",
  },
  {
    name: "سامي الحربي",
    role: "خبير تعديل صور",
    avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=240&h=240&fit=crop",
  },
  {
    name: "رامي الخطيب",
    role: "مصور ماكرو",
    avatar: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=240&h=240&fit=crop",
  },
  {
    name: "باسم المصري",
    role: "مصور فني",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=240&h=240&fit=crop",
  },
  {
    name: "منصور الزهراني",
    role: "مصور زفاف",
    avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=240&h=240&fit=crop",
  },
  {
    name: "فيصل الدوسري",
    role: "مصور جوي",
    avatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=240&h=240&fit=crop",
  },
  {
    name: "لؤي الصالح",
    role: "مصور تجاري",
    avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=240&h=240&fit=crop",
  },
  {
    name: "طارق النعيمي",
    role: "مصور معماري",
    avatar: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=240&h=240&fit=crop",
  },
  {
    name: "أحمد الشهري",
    role: "مصور رياضي",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=240&h=240&fit=crop",
  },
  {
    name: "ماجد القحطاني",
    role: "مصور استوديو",
    avatar: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=240&h=240&fit=crop",
  },
  {
    name: "ياسر العتيبي",
    role: "مصور رحالة",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=240&h=240&fit=crop",
  },
  {
    name: "دحام الحسيني",
    role: "فنان بصري",
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=240&h=240&fit=crop",
  },
  {
    name: "نايف المطيري",
    role: "مصور مواليد",
    avatar: "https://images.unsplash.com/photo-1528892952291-009c663ce843?w=240&h=240&fit=crop",
  },
  {
    name: "عبدالله الغامدي",
    role: "مصور عقارات",
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=240&h=240&fit=crop",
  },
  {
    name: "كريم الفهد",
    role: "خبير إضاءة",
    avatar: "https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?w=240&h=240&fit=crop",
  },
  {
    name: "سلطان الراجحي",
    role: "مصور أزياء",
    avatar: "https://images.unsplash.com/photo-1541647376583-8934aaf3448a?w=240&h=240&fit=crop",
  },
  {
    name: "فهد السبيعي",
    role: "مراجع معدات",
    avatar: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=240&h=240&fit=crop",
  },
  {
    name: "راشد الجاسر",
    role: "فنان بصري",
    avatar: "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=240&h=240&fit=crop",
  },
];

function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function GitHubGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function XGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function About() {
  const posts = Array.isArray(postsData?.posts) ? postsData.posts : [];

  // Merge authors from posts.json with the full writers roster without duplicates
  const writerMap = new Map();
  posts.forEach((post) => {
    if (post?.author?.name && !writerMap.has(post.author.name)) {
      writerMap.set(post.author.name, {
        name: post.author.name,
        role: post.author.role || "مصور محترف",
        avatar: post.author.avatar,
      });
    }
  });
  EXTRA_WRITERS.forEach((writer) => {
    if (!writerMap.has(writer.name)) {
      writerMap.set(writer.name, writer);
    }
  });

  const writers = Array.from(writerMap.values());

  return (
    <div className="relative bg-[#0B0B0C] text-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-900 py-20 sm:py-24">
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
          className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-[#FF5A00]/10 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#FF5A00]/35 bg-[#1B120C]/90 px-4 py-1.5 text-xs font-bold text-[#FF7A2F]">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
              <span className="h-1 w-1 rounded-full bg-[#FF5A00]/65" />
            </span>
            <span>من نحن</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px]">
            مهمتنا هي <span className="text-[#FF6B00]">الإعلام</span> و<span className="text-[#FF6B00]">الإلهام</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-xs leading-loose text-zinc-400 sm:text-sm md:text-base">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة
            ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          {/* 4 Stats Cards */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {ABOUT_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.id}
                  className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800/90 bg-[#141417]/90 px-4 py-6 backdrop-blur-sm transition duration-300 hover:border-[#FF5A00]/40">
                  <Icon className="mb-3 h-5 w-5 text-[#FF6B00]" strokeWidth={2.1} />
                  <span className="text-xl font-extrabold text-[#FF6B00] sm:text-2xl">{stat.value}</span>
                  <span className="mt-1 text-xs font-medium text-zinc-400">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Core Values Section (قيمنا) */}
      <section className="border-b border-zinc-900 bg-[#0E0E10] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="flex items-center justify-center gap-3 text-2xl font-extrabold text-white sm:text-4xl">
              <span className="h-7 w-1 rounded-full bg-[#FF5A00]" aria-hidden="true" />
              <span>قيمنا</span>
              <span className="h-7 w-1 rounded-full bg-[#FF5A00]" aria-hidden="true" />
            </h2>
            <p className="mt-2.5 text-xs text-zinc-400 sm:text-sm">المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800/80 bg-[#141417] px-5 py-8 text-center transition duration-300 hover:border-[#FF5A00]/45 hover:bg-[#18181c]">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-[#FF6B00]">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-sm font-extrabold text-white sm:text-base">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-zinc-400">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Writers Section (تعرف على كتابنا) */}
      <section className="bg-[#0B0B0C] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5A00]/35 bg-[#1B120C] px-4 py-1.5 text-xs font-bold text-[#FF7A2F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A00]" aria-hidden="true" />
              <span>فريقنا</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">تعرف على كتابنا</h2>
            <p className="mt-2.5 text-xs text-zinc-400 sm:text-sm">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {writers.map((writer) => (
              <div
                key={writer.name}
                className="group flex flex-col items-center rounded-2xl border border-zinc-800/85 bg-[#141416] px-6 py-8 text-center transition duration-300 hover:-translate-y-0.5 hover:border-[#FF5A00]/60 hover:bg-[#17171a]">
                {/* Circular Avatar with Orange Check Badge */}
                <div className="relative mb-4">
                  <img
                    src={writer.avatar}
                    alt={writer.name}
                    className="h-20 w-20 rounded-full object-cover ring-2 ring-zinc-700/80 transition duration-300 group-hover:ring-[#FF5A00]/70"
                    loading="lazy"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF5A00] text-white ring-2 ring-[#141416]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                </div>

                {/* Writer Name & Specialty Role */}
                <h3 className="text-base font-extrabold text-white">{writer.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#FF6B00]">{writer.role}</p>

                {/* Social Icon Buttons (X, GitHub, LinkedIn) */}
                <div className="mt-5 flex items-center justify-center gap-2">
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${writer.name} على إكس`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F1F23] text-zinc-400 transition hover:bg-[#FF5A00] hover:text-white">
                    <XGlyph />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${writer.name} على جيت هب`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F1F23] text-zinc-400 transition hover:bg-[#FF5A00] hover:text-white">
                    <GitHubGlyph />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${writer.name} على لينكد إن`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F1F23] text-zinc-400 transition hover:bg-[#FF5A00] hover:text-white">
                    <LinkedInGlyph />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Width Orange Gradient CTA Banner (لديك أسئلة؟ دعنا نتحدث!) */}
      <section className="bg-gradient-to-l from-[#FF5A00] via-[#FF7300] to-[#F59E0B] px-4 py-16 text-center text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">لديك أسئلة؟ دعنا نتحدث!</h2>
          <p className="mx-auto mt-3.5 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="mailto:contact@adasa.blog"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D0D0F] px-6 py-3 text-xs font-extrabold text-white shadow-lg transition hover:bg-zinc-900 sm:text-sm">
              <Mail className="h-4 w-4" />
              <span>تواصل معنا</span>
            </a>

            <Link
              to="/blog"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-sm">
              تصفح المقالات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
