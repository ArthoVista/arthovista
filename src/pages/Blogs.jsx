import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Search, BookOpen, Clock, Calendar, ArrowRight,
  Sparkles, Filter, ShieldCheck, Tag, CheckCircle2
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

export default function Blogs() {
  useDocumentMetadata(BLOGS_SEO.title, BLOGS_SEO.description, {
    canonical: BLOGS_SEO.canonical,
    image: BLOGS_SEO.image,
    imageAlt: BLOGS_SEO.imageAlt,
  });

  const { openConsultationModal } = useConsultation();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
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

  const featuredPost = useMemo(() => {
    return allBlogs.find((p) => p.featured) || allBlogs[0];
  }, [allBlogs]);

  return (
    <div className="relative overflow-hidden bg-[#F5F3EB] pt-6 pb-20">
      <script type="application/ld+json">
        {JSON.stringify(blogsStructuredData)}
      </script>

      {/* HERO SECTION */}
      <section className="relative bg-[#F5F3EB] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-12 text-center relative z-10">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAF4EF] border border-[#D5E9DD] text-[#16835D] text-xs font-bold uppercase tracking-wider mb-5">
            <BookOpen size={14} />
            <span>Browse Blogs ({blogPosts.length}) & Guides</span>
          </div>

          <h1
            className="font-display font-black text-[#101E36] tracking-tight leading-tight max-w-4xl mx-auto"
            style={{ fontSize: "clamp(30px, 5vw, 56px)" }}
          >
            Authoritative Guides for{" "}
            <span className="text-[#16835D]">MSMEs & Startups</span>
          </h1>

          <p className="mt-5 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive, verified guides covering government subsidies, loan
            schemes, corporate registrations, IP protection, and high-impact
            digital growth strategies.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
            <span>Want weekly subsidy alerts directly in your inbox?</span>
            <Link
              to="/newsletter"
              className="text-[#16835D] hover:text-[#116747] font-bold underline underline-offset-4 inline-flex items-center gap-1 transition-colors"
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
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search schemes, loans, registrations, FSSAI, ISO..."
                className="w-full pl-12 pr-20 py-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16835D]/15 focus:border-[#16835D] transition-all text-sm sm:text-base shadow-md"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-xs font-bold text-slate-600 hover:text-[#16835D] bg-slate-100 hover:bg-[#EAF4EF] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-5xl mx-auto">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer border ${isSelected
                      ? "bg-[#16835D] text-white border-[#16835D] shadow-md shadow-[#16835D]/15"
                      : "bg-white text-slate-700 border-slate-200 hover:border-[#B9D9C8] hover:bg-[#F5F3EB] hover:text-[#16835D] shadow-sm"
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
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-14 relative z-10">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white p-6 sm:p-9 shadow-lg shadow-slate-200/60">
            <div className="grid md:grid-cols-12 gap-8 items-center">

              <div className="md:col-span-7 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="px-3 py-1.5 rounded-full bg-[#EAF4EF] border border-[#D5E9DD] text-[#16835D] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={13} />
                    Featured Guide
                  </span>

                  <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
                    <Tag size={13} className="text-[#C87932]" />
                    {featuredPost.category}
                  </span>

                  <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
                    <Clock size={13} />
                    {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-[#101E36] leading-tight">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="hover:text-[#16835D] transition-colors"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="text-slate-600 mt-4 text-sm sm:text-base leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="btn-primary-3d inline-flex items-center gap-2"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight size={16} />
                  </Link>

                  <button
                    onClick={() => openConsultationModal(featuredPost.title)}
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F3EB] text-[#101E36] font-bold px-5 py-3 rounded-xl border border-slate-200 hover:border-[#B9D9C8] text-sm transition-all shadow-sm cursor-pointer"
                  >
                    <ShieldCheck size={16} className="text-[#16835D]" />
                    <span>Get Advisory Assistance</span>
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 lg:col-span-4 hidden md:flex flex-col justify-center bg-[#F5F3EB] p-6 rounded-xl border border-slate-200 shadow-inner">
                <div className="text-xs font-bold text-[#16835D] uppercase tracking-wider mb-4">
                  What's Inside This Guide
                </div>

                <ul className="space-y-3 text-xs text-slate-700 font-medium">
                  {featuredPost.tableOfContents.slice(0, 5).map((toc) => (
                    <li key={toc.id} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={14}
                        className="text-[#16835D] shrink-0 mt-0.5"
                      />
                      <span>{toc.label}</span>
                    </li>
                  ))}

                  {featuredPost.tableOfContents.length > 5 && (
                    <li className="text-slate-500 italic pl-6">
                      + {featuredPost.tableOfContents.length - 5} more sections & FAQs...
                    </li>
                  )}
                </ul>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ARTICLE GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-[#16835D]" />
            <h3 className="font-display font-bold text-[#101E36] text-lg sm:text-xl">
              {selectedCategory === "All"
                ? "All Knowledge Base Articles"
                : `${selectedCategory} Guides`}
            </h3>

            <span className="ml-1 px-2.5 py-1 rounded-full bg-[#EAF4EF] text-xs font-bold text-[#16835D] border border-[#D5E9DD]">
              {filteredPosts.length}
            </span>
          </div>

          {searchQuery && (
            <p className="text-xs text-slate-500 font-medium">
              Showing results for "
              <span className="text-[#101E36] font-bold">{searchQuery}</span>"
            </p>
          )}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 shadow-md">
            <BookOpen
              size={46}
              className="mx-auto text-slate-400 mb-4"
            />
            <h4 className="font-display font-bold text-[#101E36] text-lg">
              No articles found
            </h4>
            <p className="text-slate-600 text-sm mt-2 max-w-md mx-auto">
              We couldn't find any guides matching "{searchQuery}". Try
              searching for terms like "PMEGP", "ISO", "FSSAI", "OPC", or
              "CGTMSE".
            </p>

            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16835D] text-white text-xs font-bold hover:bg-[#116747] shadow-sm transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredPosts.map((post) => (
              <article
                key={post._id || post.slug || post.id}
                className="group relative rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-md shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 hover:border-[#B9D9C8] transition-all duration-300"
              >
                <div>
                  {/* Category & Read Time */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-4 font-medium">
                    <span className="px-2.5 py-1.5 rounded-lg bg-[#EAF4EF] text-[#16835D] border border-[#D5E9DD] font-bold">
                      {post.category}
                    </span>

                    <span className="flex items-center gap-1 text-slate-500 shrink-0">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="font-display font-bold text-lg sm:text-xl text-[#101E36] group-hover:text-[#16835D] transition-colors leading-snug line-clamp-2">
                    <Link to={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h4>

                  {/* Excerpt */}
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                    <Calendar size={12} />
                    <span>{post.date}</span>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16835D] hover:text-[#116747] transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ====== BOTTOM CTA BANNER ====== */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 relative z-10">
        <div className="rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden border border-white/20 bg-gradient-to-r from-green-500 via-blue-500 to-green-500 text-white shadow-xl">
          <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white">
            Need Personalized Assistance for Your Business?
          </h3>
          <p className="text-white/90 text-sm sm:text-base mt-3 max-w-xl mx-auto font-medium">
            Our empanelled team of financial and legal advisors assists you from DPR structuring to bank sanctions and statutory licensing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => openConsultationModal("Knowledge Hub Banner")}
              className="btn-3d inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-bold px-7 py-3.5 rounded-xl shadow-lg text-sm transition-all cursor-pointer"
            >
              <Sparkles size={16} className="text-amber-500" />
              <span>Book a Consultation</span>
            </button>
          </div>
        </div>
      </div> */}
    </div>
  );
}