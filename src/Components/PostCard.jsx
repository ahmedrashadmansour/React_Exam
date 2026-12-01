import { Link } from "react-router-dom";
import { Clock, Calendar, ArrowLeft } from "lucide-react";

export default function PostCard({ post, viewMode = "grid" }) {
  const isList = viewMode === "list";

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 transition duration-300 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5 ${
        isList ? "flex flex-col md:flex-row" : "flex flex-col"
      }`}>
      {/* Thumbnail */}
      <Link
        to={`/blog/${post.slug}`}
        className={`relative block overflow-hidden ${isList ? "md:w-80 md:shrink-0" : "aspect-video w-full"}`}>
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 right-3 rounded-full bg-zinc-950/80 px-3 py-1 text-xs font-bold text-amber-400 backdrop-blur-sm">
          {post.category}
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-amber-500" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              {post.readTime}
            </span>
          </div>

          <Link to={`/blog/${post.slug}`}>
            <h3 className="mb-2 text-lg font-bold text-white transition group-hover:text-amber-400">{post.title}</h3>
          </Link>

          <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
        </div>

        {/* Footer: Author + Read More */}
        <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4">
          <div className="flex items-center gap-2.5">
            <img src={post.author.avatar} alt={post.author.name} className="h-8 w-8 rounded-full object-cover ring-1 ring-amber-500/40" />
            <div>
              <p className="text-xs font-bold text-zinc-200">{post.author.name}</p>
              <p className="text-[11px] text-zinc-500">{post.author.role}</p>
            </div>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 transition hover:text-amber-300">
            اقرأ المزيد
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
