import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Search, BookOpen, Clock, Calendar, ArrowRight,
  Sparkles, Filter, ShieldCheck, Tag, CheckCircle2, ChevronDown
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { blogSummaries as blogPosts, categories } from "../data/blogSummaries";
import { useConsultation } from "../context/ConsultationContext";
import {
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const BLOGS_SEO = publicSeoPages.blogs;
const blogsStructuredData = createPageStructuredData(
  createSimpleWebPageSchema(BLOGS_SEO, { pageType: "CollectionPage" })
);

const INITIAL_VISIBLE_BLOGS = 6;
const LOAD_MORE_STEP = 6;

export default function Blogs() {
  useDocumentMetadata(BLOGS_SEO.title, BLOGS_SEO.description, {
    canonical: BLOGS_SEO.canonical,
    image: BLOGS_SEO.image,
    imageAlt: BLOGS_SEO.imageAlt,
  });

  const { openConsultationModal } = useConsultation();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_BLOGS);
  const [allBlogs, setAllBlogs] = useState(blogPosts);

  useEffect(() => {
    let isMounted = true;
    axios.get("/api/blogs")
      .then((res) => {
        if (isMounted && res.data.success && res.data.data?.length > 0) {
          const apiBlogs = res.data.data;
          const apiSlugs = new Set(apiBlogs.map((b) => b.slug));
          const nonDuplicateStatic = blogPosts.filter(
            (b) => !apiSlugs.has(b.slug)
          );
          setAllBlogs([...apiBlogs, ...nonDuplicateStatic]);
        }
      })
      .catch(() => { });
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredPosts = useMemo(() => {
    return allBlogs.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.keywords?.some((k) =>
          k.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [allBlogs, selectedCategory, searchQuery]);

  const visiblePosts = useMemo(
    () => filteredPosts.slice(0, visibleCount),
    [filteredPosts, visibleCount]
  );

  const featuredPost = useMemo(() => {
    return allBlogs.find((p) => p.featured) || allBlogs[0];
  }, [allBlogs]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_VISIBLE_BLOGS);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_VISIBLE_BLOGS);
  };

  return (
    <div className="relative overflow-hidden bg-[#F5F3EB] pb-20">
      <script type="application/ld+json">
        {JSON.stringify(blogsStructuredData)}
      </script>

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#091529] via-[#101E36] to-[#083F9B]/90 text-white border-b border-[#E8EDF4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18 pb-14 text-center relative z-10">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-[#FF914D] text-xs font-bold uppercase tracking-wider mb-5">
            <BookOpen size={14} />
            <span>Knowledge Hub · {allBlogs.length} Guides</span>
          </div>

          <h1
            className="font-display font-black text-white leading-tight max-w-4xl mx-auto"
            style={{ fontSize: "clamp(30px, 5vw, 54px)" }}
          >
            Authoritative Guides for{" "}
            <span className="text-[#FF914D]">MSMEs &amp; Startups</span>
          </h1>

          <p className="mt-5 text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive, verified guides covering government subsidies, loan
            schemes, corporate registrations, IP protection, and business
            growth strategies.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
            <span>Want weekly subsidy alerts directly in your inbox?</span>
            <Link
              to="/newsletter"
              className="text-[#FF914D] hover:text-white font-bold underline underline-offset-4 inline-flex items-center gap-1 transition-colors"
            >
              <span>Subscribe to Newsletter</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Search */}
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="relative flex items-center">
              <Search
                className="absolute left-4 text-slate-400"
                size={19}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search schemes, loans, registrations, FSSAI, ISO..."
                className="w-full pl-12 pr-20 py-4 bg-white border border-white/20 rounded-xl text-[#101E36] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F65408] transition-all text-sm sm:text-base shadow-xl"
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearchChange("")}
                  className="absolute right-4 text-xs font-bold text-[#101E36] hover:text-[#F65408] bg-slate-100 hover:bg-[#FFF0DC] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${isSelected
                    ? "bg-[#F65408] text-white border-[#F65408] shadow-md"
                    : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLE SPOTLIGHT */}
      {selectedCategory === "All" && !searchQuery && featuredPost && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-14 relative z-10">
          <div className="relative rounded-2xl overflow-hidden border border-[#E8EDF4] bg-white p-6 sm:p-10 shadow-lg text-center">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              <span className="px-3.5 py-1.5 rounded-full bg-[#FFF0DC] border border-[#F65408]/25 text-[#F65408] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <Sparkles size={13} />
                Featured Guide
              </span>

              <span className="text-xs text-[#083F9B] bg-[#DCEBFA]/70 px-3 py-1 rounded-full inline-flex items-center gap-1 font-semibold">
                <Tag size={12} />
                {featuredPost.category}
              </span>

              <span className="text-xs text-[#52647A] inline-flex items-center gap-1 font-semibold">
                <Clock size={13} />
                {featuredPost.readTime}
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-[#101E36] leading-tight max-w-3xl mx-auto">
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="hover:text-[#0961C8] transition-colors"
              >
                {featuredPost.title}
              </Link>
            </h2>

            <p className="text-[#52647A] mt-4 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto line-clamp-3">
              {featuredPost.excerpt}
            </p>

            {featuredPost.tableOfContents?.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
                {featuredPost.tableOfContents.slice(0, 4).map((toc) => (
                  <span
                    key={toc.id}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#101E36] bg-[#F5F3EB] border border-[#E8EDF4] px-3 py-1.5 rounded-lg"
                  >
                    <CheckCircle2 size={13} className="text-[#087F32] shrink-0" />
                    <span>{toc.label}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-md transition-all"
              >
                <span>Read Full Guide</span>
                <ArrowRight size={16} />
              </Link>

              <button
                onClick={() => openConsultationModal(featuredPost.title)}
                className="inline-flex items-center gap-2 bg-[#F1F7FD] hover:bg-[#DCEBFA] text-[#083F9B] font-bold px-5 py-3 rounded-xl border border-[#DCEBFA] text-sm transition-all cursor-pointer"
              >
                <ShieldCheck size={16} className="text-[#0961C8]" />
                <span>Get Advisory Assistance</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ARTICLE GRID (3 COLUMNS ON DESKTOP x 2 ROWS INITIALLY, CENTERED) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-10">
        <div className="text-center mb-10 pb-5 border-b border-[#E8EDF4]">
          <div className="inline-flex items-center justify-center gap-2">
            <Filter size={18} className="text-[#F65408]" />
            <h3 className="font-display font-bold text-[#101E36] text-xl sm:text-2xl">
              {selectedCategory === "All"
                ? "All Knowledge Base Articles"
                : `${selectedCategory} Guides`}
            </h3>
            <span className="ml-1 px-2.5 py-0.5 rounded-full bg-[#E5F5E5] text-xs font-bold text-[#087F32] border border-[#087F32]/20">
              {filteredPosts.length}
            </span>
          </div>

          {searchQuery && (
            <p className="text-xs text-[#52647A] font-medium mt-2">
              Showing results for &ldquo;
              <span className="text-[#101E36] font-bold">{searchQuery}</span>&rdquo;
            </p>
          )}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E8EDF4] p-8 shadow-md">
            <BookOpen size={46} className="mx-auto text-slate-400 mb-4" />
            <h4 className="font-display font-bold text-[#101E36] text-lg">
              No articles found
            </h4>
            <p className="text-[#52647A] text-sm mt-2 max-w-md mx-auto">
              We couldn&apos;t find any guides matching &ldquo;{searchQuery}&rdquo;. Try
              searching for terms like &ldquo;PMEGP&rdquo;, &ldquo;ISO&rdquo;, &ldquo;FSSAI&rdquo;, &ldquo;OPC&rdquo;, or
              &ldquo;CGTMSE&rdquo;.
            </p>

            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setVisibleCount(INITIAL_VISIBLE_BLOGS);
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {visiblePosts.map((post) => {
                const cardImg = post.coverImage || post.image;
                return (
                  <article
                    key={post._id || post.slug || post.id}
                    className="group relative rounded-2xl bg-white border border-[#E8EDF4] p-6 sm:p-7 flex flex-col justify-start text-center shadow-sm hover:shadow-xl hover:border-[#F65408]/40 transition-all duration-300"
                  >
                    <div>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="block mb-4 overflow-hidden rounded-xl border border-[#E8EDF4]"
                      >
                        {cardImg ? (
                          <img
                            src={cardImg}
                            alt={post.coverImageAlt || post.title}
                            loading="lazy"
                            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#091529] via-[#102C50] to-[#083F9B] flex items-center justify-center">

                            {/* Decorative background elements */}
                            <div className="absolute -top-16 -right-10 w-52 h-52 rounded-full border border-white/10" />
                            <div className="absolute -top-8 -right-2 w-36 h-36 rounded-full border border-white/10" />
                            <div className="absolute -bottom-20 -left-12 w-48 h-48 rounded-full bg-[#F65408]/10 blur-2xl" />

                            {/* Subtle grid pattern */}
                            <div
                              className="absolute inset-0 opacity-[0.08]"
                              style={{
                                backgroundImage:
                                  "radial-gradient(circle, white 1px, transparent 1px)",
                                backgroundSize: "20px 20px",
                              }}
                            />

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-center justify-center gap-3 px-6 text-center">

                              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                                <BookOpen size={27} className="text-[#FF914D]" />
                              </div>

                              <div>
                                <p className="text-[10px] uppercase tracking-[3px] font-bold text-white/60">
                                  ARTHOVISTA KNOWLEDGE HUB
                                </p>

                                <p className="mt-2 text-sm font-bold text-white line-clamp-1">
                                  {post.category}
                                </p>
                              </div>

                              <div className="w-10 h-1 rounded-full bg-gradient-to-r from-[#F65408] to-[#FF914D]" />
                            </div>
                          </div>
                        )}
                      </Link>

                      {/* Category & Read Time */}
                      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#52647A] mb-4 font-medium">
                        <span className="px-3 py-1 rounded-full bg-[#DCEBFA]/70 text-[#083F9B] font-bold">
                          {post.category}
                        </span>

                        <span className="inline-flex items-center gap-1 text-[#52647A] shrink-0">
                          <Clock size={12} />
                          {post.readTime}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="font-display font-bold text-lg sm:text-xl text-[#101E36] group-hover:text-[#0961C8] transition-colors leading-snug line-clamp-2">
                        <Link to={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h4>

                      {/* Excerpt */}
                      <p className="mt-3 text-xs sm:text-sm text-[#52647A] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E8EDF4] flex flex-col items-center gap-2.5">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#52647A] font-medium">
                        <Calendar size={12} />
                        <span>{post.date}</span>
                      </div>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F65408] hover:text-[#C94308] transition-colors"
                      >
                        <span>Read Article</span>
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* View More / Show Less */}
            {filteredPosts.length > INITIAL_VISIBLE_BLOGS && (
              <div className="mt-10 text-center">
                {visibleCount < filteredPosts.length ? (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) =>
                        Math.min(prev + LOAD_MORE_STEP, filteredPosts.length)
                      )
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#F1F7FD] text-[#083F9B] border border-[#DCEBFA] font-bold text-sm shadow-sm transition-all cursor-pointer"
                  >
                    <span>
                      View More ({filteredPosts.length - visibleCount} remaining)
                    </span>
                    <ChevronDown size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(INITIAL_VISIBLE_BLOGS)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#F1F7FD] text-[#52647A] border border-[#E8EDF4] font-bold text-sm shadow-sm transition-all cursor-pointer"
                  >
                    <span>Show Less</span>
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
