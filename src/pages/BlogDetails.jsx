import { useParams, Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import postsData from "../data/posts.json";
import PostCard from "../Components/PostCard";

export default function BlogDetails() {
  const { slug } = useParams();
  const { posts } = postsData;

  const post = posts.find((p) => p.slug === slug);

  // If slug doesn't match any post
  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-white">المقال غير موجود</h1>
        <p className="mt-3 text-zinc-400">عذراً، لم نتمكن من العثور على المقال المطلوب.</p>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950">
          <ArrowRight className="h-4 w-4" />
          العودة إلى المدونة
        </Link>
      </div>
    );
  }

  // Related posts from same category
  const relatedPosts = posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3);

  // Format markdown-like content blocks
  const renderContent = (text) => {
    return text.split("\n\n").map((block, index) => {
      if (block.startsWith("## ")) {
        return (
          <h2 key={index} className="mt-8 mb-3 text-2xl font-extrabold text-amber-400">
            {block.replace("## ", "")}
          </h2>
        );
      }
      return (
        <p key={index} className="mb-4 text-base leading-8 text-zinc-300">
          {block}
        </p>
      );
    });
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back Button */}
      <Link to="/blog" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-zinc-400 transition hover:text-amber-400">
        <ArrowRight className="h-4 w-4" />
        العودة إلى المدونة
      </Link>

      {/* Post Header */}
      <header className="mb-8">
        <span className="inline-block rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-bold text-amber-400">{post.category}</span>

        <h1 className="mt-4 text-3xl font-extrabold leading-snug text-white sm:text-5xl">{post.title}</h1>

        <p className="mt-4 text-lg text-zinc-400">{post.excerpt}</p>

        {/* Author & Meta */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-zinc-800 py-4">
          <div className="flex items-center gap-3">
            <img src={post.author.avatar} alt={post.author.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-amber-500/50" />
            <div>
              <p className="font-bold text-white">{post.author.name}</p>
              <p className="text-xs text-zinc-400">{post.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-amber-500" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-500" />
              {post.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="mb-10 overflow-hidden rounded-3xl border border-zinc-800">
        <img src={post.image} alt={post.title} className="max-h-[460px] w-full object-cover" />
      </div>

      {/* Article Body */}
      <div className="prose-invert max-w-none">{renderContent(post.content)}</div>

      {/* Tags */}
      <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-6">
        <Tag className="ml-2 h-4 w-4 text-amber-500" />
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-semibold text-zinc-300">
            #{tag}
          </span>
        ))}
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="mt-16 border-t border-zinc-800 pt-12">
          <h3 className="mb-6 text-2xl font-extrabold text-white">مقالات ذات صلة</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((item) => (
              <PostCard key={item.id} post={item} viewMode="grid" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
