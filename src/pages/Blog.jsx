import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, LayoutGrid, List, Filter, RotateCcw } from "lucide-react";
import postsData from "../data/posts.json";
import PostCard from "../Components/PostCard";

const POSTS_PER_PAGE = 6;

export default function Blog() {
  const { posts } = postsData;
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  const [currentPage, setCurrentPage] = useState(1);

  const selectedCategory = searchParams.get("category") || "الكل";

  const categories = useMemo(() => {
    return ["الكل", ...new Set(posts.map((post) => post.category))];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === "الكل" || post.category === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        (Array.isArray(post.tags) && post.tags.some((tag) => tag.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(1, totalPages));

  const paginatedPosts = useMemo(() => {
    const startIndex = (safePage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, safePage]);

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCurrentPage(1);
    if (value === "الكل") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setCurrentPage(1);
    setSearchParams({});
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">مدونة عدسة</h1>
        <p className="mt-2 text-zinc-400">تصفح {posts.length} مقالاً متخصصاً في فنون وتقنيات التصوير الفوتوغرافي</p>
      </div>

      {/* Controls Bar: Search + Dropdown Filter + Grid/List Switcher */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 md:flex-row md:items-center md:justify-between">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="ابحث بالعنوان، الوصف، أو الوسوم..."
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 py-2.5 pr-10 pl-4 text-sm text-white placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Category Dropdown */}
          <div className="relative flex items-center">
            <Filter className="pointer-events-none absolute right-3 h-4 w-4 text-amber-500" />
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              aria-label="تصفية حسب التصنيف"
              className="cursor-pointer appearance-none rounded-xl border border-zinc-700 bg-zinc-950 py-2.5 pr-9 pl-8 text-sm font-semibold text-white focus:border-amber-500 focus:outline-none">
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "الكل" ? "جميع التصنيفات" : cat}
                </option>
              ))}
            </select>
          </div>

          {/* View Switcher: Grid vs List */}
          <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-950 p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="عرض شبكي"
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === "grid" ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-white"
              }`}>
              <LayoutGrid className="h-4 w-4" />
              <span>شبكي</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              title="عرض قائمة"
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === "list" ? "bg-amber-500 text-zinc-950" : "text-zinc-400 hover:text-white"
              }`}>
              <List className="h-4 w-4" />
              <span>قائمة</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Count & Reset */}
      <div className="mb-6 flex items-center justify-between text-sm text-zinc-400">
        <span>
          عرض <strong className="text-white">{paginatedPosts.length}</strong> من أصل{" "}
          <strong className="text-white">{filteredPosts.length}</strong> تدوينة
        </span>

        {(searchQuery || selectedCategory !== "الكل") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300">
            <RotateCcw className="h-3.5 w-3.5" />
            إعادة ضبط الفلاتر
          </button>
        )}
      </div>

      {/* Posts Display */}
      {paginatedPosts.length > 0 ? (
        <div className={viewMode === "grid" ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-6"}>
          {paginatedPosts.map((post) => (
            <PostCard key={post.id} post={post} viewMode={viewMode} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 py-16 text-center">
          <p className="text-lg font-bold text-white">لا توجد تدوينات مطابقة لبحثك</p>
          <p className="mt-1 text-sm text-zinc-400">جرب تغيير كلمات البحث أو اختيار تصنيف آخر</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-zinc-950 hover:bg-amber-400">
            عرض كل التدوينات
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => handlePageChange(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-300 transition hover:border-amber-500 disabled:cursor-not-allowed disabled:opacity-40">
            السابق
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              type="button"
              key={page}
              onClick={() => handlePageChange(page)}
              className={`h-10 w-10 rounded-xl text-sm font-bold transition ${
                safePage === page
                  ? "bg-amber-500 text-zinc-950"
                  : "border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-amber-500/60"
              }`}>
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
            disabled={safePage === totalPages}
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-300 transition hover:border-amber-500 disabled:cursor-not-allowed disabled:opacity-40">
            التالي
          </button>
        </div>
      )}
    </div>
  );
}
