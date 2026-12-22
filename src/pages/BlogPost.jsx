import { useState, useMemo, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  Clock, Calendar, ArrowLeft, ArrowRight,
  CheckCircle2, AlertTriangle, Info, FileText,
  ChevronDown, ChevronUp, Sparkles, MessageCircle,
  Copy, Check, Landmark
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { blogPosts } from "../data/blogData";
import { useConsultation } from "../context/ConsultationContext";
import { createBlogSeoPage, createBlogStructuredData } from "../data/publicSeoPages";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0961C8]";
const shareBtn = `w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#D5DEEA] text-[#101E36] hover:border-[#0961C8] hover:text-[#0961C8] transition-colors ${focusRing}`;
const sectionClass = "scroll-mt-28";
const h2Class = "font-display font-bold text-2xl sm:text-[28px] leading-tight text-[#101E36] mb-5";

export default function BlogPost() {
  const { slug } = useParams();
  const { openConsultationModal } = useConsultation();

  const [activeToc, setActiveToc] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const articleRef = useRef(null);

  // Find post matching slug (check static data first, then dynamic API)
  const staticPost = useMemo(() => {
    return blogPosts.find((p) => p.slug === slug);
  }, [slug]);

  // Result is tagged with its slug, so an old article never shows under a new URL
  const [fetched, setFetched] = useState({ slug: null, post: null });
  const [brokenImages, setBrokenImages] = useState([]);

  useEffect(() => {
    if (!staticPost) {
      axios.get(`/api/blogs/${slug}`)
        .then((res) => {
          setFetched({ slug, post: res.data.success ? res.data.data : null });
        })
        .catch(() => setFetched({ slug, post: null }));
    }
  }, [slug, staticPost]);

  const isLoading = !staticPost && fetched.slug !== slug;
  const post = staticPost || (fetched.slug === slug ? fetched.post : null);

  const blogSeo = useMemo(() => (post ? createBlogSeoPage(post) : null), [post]);
  const blogStructuredData = useMemo(
    () => (post && blogSeo ? createBlogStructuredData(post, blogSeo) : null),
    [post, blogSeo]
  );

  // Dynamic SEO Metadata
  useDocumentMetadata(
    blogSeo ? blogSeo.title : "Article Not Found | ArthoVista",
    blogSeo ? blogSeo.description : "The requested guide could not be found on ArthoVista.",
    blogSeo
      ? {
        canonical: blogSeo.canonical,
        image: post?.coverImage || post?.image || blogSeo.image,
        imageAlt: post?.coverImageAlt || blogSeo.imageAlt,
        type: "article",
      }
      : { canonical: false, robots: "noindex, nofollow" }
  );

  // Related posts (from same category or next posts)
  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return blogPosts
      .filter((p) => p.id !== post.id && (p.category === post.category || p.featured))
      .slice(0, 3);
  }, [post]);

  // Scroll spy + reading progress
  useEffect(() => {
    if (!post) return;
    const tocList = post.tableOfContents || [];
    const handleScroll = () => {
      // getBoundingClientRect is viewport-relative, so nested positioned parents don't skew it
      let current = tocList[0]?.id || "";
      tocList.forEach((t) => {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= 180) current = t.id;
      });
      setActiveToc(current);

      const article = articleRef.current;
      if (article) {
        const { top, height } = article.getBoundingClientRect();
        const distance = height - window.innerHeight;
        setProgress(distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 0);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post]);

  // Close any open FAQ when moving to another article
  useEffect(() => {
    setOpenFaqIndex(null);
  }, [slug]);

  if (isLoading) {
    return (
      <div role="status" aria-label="Loading article" className="min-h-[60vh] max-w-[1040px] mx-auto px-5 py-16 animate-pulse motion-reduce:animate-none">
        <div className="h-4 w-40 rounded bg-[#E8EDF4]" />
        <div className="mt-8 h-10 w-full max-w-2xl rounded bg-[#E8EDF4]" />
        <div className="mt-3 h-10 w-full max-w-md rounded bg-[#E8EDF4]" />
        <div className="mt-8 h-4 w-full max-w-xl rounded bg-[#E8EDF4]" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[60vh] bg-[#F5F3EB] flex flex-col items-center justify-center text-center px-4 py-20">
        <h2 className="font-display font-bold text-3xl text-[#101E36]">Article Not Found</h2>
        <p className="text-[#52647A] mt-2 text-sm max-w-md">
          The guide you are looking for may have been moved or updated.
        </p>
        <Link
          to="/blogs"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white font-bold text-sm transition-all"
        >
          <ArrowLeft size={16} /> Back to Knowledge Hub
        </Link>
      </div>
    );
  }

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator?.clipboard) {
      navigator.clipboard.writeText(blogSeo?.canonical || window.location.href);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = encodeURIComponent(
    blogSeo?.canonical || `https://www.arthovista.com/blog/${post.slug}`
  );
  const shareTitle = encodeURIComponent(post.title);
  const coverImage = post.coverImage || post.image || "";
  const hasImage = (url) => Boolean(url) && !brokenImages.includes(url);
  const markBroken = (url) => setBrokenImages((list) => [...list, url]);
  const showCover = hasImage(coverImage);
  const author = post.author || "ArthoVista Advisory Team";
  const initials = author.split(" ").slice(0, 2).map((w) => w[0]).join("");
  const tocItems = post.tableOfContents || [];
  const sections = post.sections || [];

  const shareLinks = [
    { label: "WhatsApp", Icon: MessageCircle, href: `https://wa.me/?text=${shareTitle}%20${shareUrl}` },
    { label: "LinkedIn", text: "in", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
    { label: "X / Twitter", text: "𝕏", href: `https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}` },
  ];

  const shareButtons = (
    <div className="flex items-center gap-2">
      {shareLinks.map(({ label, Icon, text, href }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`Share on ${label}`} title={`Share on ${label}`} className={shareBtn}>
          {Icon ? <Icon size={17} /> : <span className="text-sm font-bold">{text}</span>}
        </a>
      ))}
      <button type="button" onClick={handleCopyLink} aria-label="Copy link" title="Copy link" className={`${shareBtn} cursor-pointer`}>
        {copied ? <Check size={17} className="text-[#087F32]" /> : <Copy size={17} />}
      </button>
      <span aria-live="polite" className="text-xs font-semibold text-[#087F32]">{copied ? "Copied" : ""}</span>
    </div>
  );

  const tocLinks = (onPick) =>
    tocItems.map((toc) => {
      const isActive = activeToc === toc.id;
      return (
        <li key={toc.id}>
          <a
            href={`#${toc.id}`}
            onClick={onPick}
            aria-current={isActive ? "location" : undefined}
            className={`block -ml-px border-l-[3px] py-2 pl-4 text-sm leading-snug transition-colors ${focusRing} ${isActive
              ? "border-[#F65408] font-bold text-[#101E36]"
              : "border-transparent text-[#52647A] hover:text-[#0961C8]"
              }`}
          >
            {toc.label}
          </a>
        </li>
      );
    });

  const formatMarkdown = (text) => {
    if (!text) return null;
    return text.split("\n").map((line, lIdx) => {
      const isBullet = line.trim().startsWith("•") || line.trim().startsWith("-");
      const cleanLine = isBullet ? line.trim().replace(/^[•-]\s*/, "") : line;
      const parts = cleanLine.split(/(\*\*.*?\*\*)/g);

      const parsedParts = parts.map((part, pIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={pIdx} className="font-bold text-[#101E36]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      if (isBullet) {
        return (
          <div key={lIdx} className="flex items-start gap-3 pl-1">
            <span className="text-[#F65408] font-bold">•</span>
            <span>{parsedParts}</span>
          </div>
        );
      }

      return (
        <p key={lIdx}>{parsedParts}</p>
      );
    });
  };

  return (
    // No overflow-hidden here: it would stop the sidebar from sticking
    <div className="bg-white pb-24">
      {blogStructuredData && (
        <script type="application/ld+json">
          {JSON.stringify(blogStructuredData)}
        </script>
      )}

      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[#F65408]"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* HEADER: complete on its own, the cover image is an optional extra */}
      <header className={`bg-[#F1F5FB] ${showCover ? "" : "border-b border-[#DCE5F1]"}`}>
        <div className={`max-w-[1040px] mx-auto px-5 sm:px-6 pt-8 sm:pt-12 ${showCover ? "pb-24 sm:pb-36" : "pb-10 sm:pb-14"}`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#52647A]">
            <Link to="/" className="hover:text-[#0961C8]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blogs" className="hover:text-[#0961C8]">Knowledge Hub</Link>
          </nav>

          <p className="mt-8 inline-block rounded-md bg-[#083F9B] px-3 py-1 text-sm font-semibold text-white">
            {post.category}
          </p>

          <h1 className="mt-4 max-w-[22ch] font-display font-black text-[32px] sm:text-5xl lg:text-[56px] leading-[1.1] tracking-tight text-[#101E36] text-balance">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-5 max-w-[62ch] text-lg sm:text-xl leading-relaxed text-[#52647A]">
              {post.excerpt}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-[#D5DEEA] pt-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="w-11 h-11 rounded-full bg-[#101E36] text-white text-sm font-bold flex items-center justify-center">
                {initials}
              </span>
              <div>
                <p className="font-bold text-[#101E36] leading-tight">{author}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#52647A]">
                  {post.date && (
                    <span className="inline-flex items-center gap-1.5"><Calendar size={14} /> Updated {post.date}</span>
                  )}
                  {post.readTime && (
                    <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
                  )}
                </p>
              </div>
            </div>
            {shareButtons}
          </div>
        </div>
      </header>

      {showCover && (
        <figure className="max-w-[1040px] mx-auto px-5 sm:px-6 -mt-16 sm:-mt-24">
          <img
            src={coverImage}
            alt={post.coverImageAlt || post.title}
            onError={() => markBroken(coverImage)}
            loading="eager"
            fetchPriority="high"
            className="w-full aspect-[16/9] sm:aspect-[2/1] object-cover rounded-2xl bg-[#DCEBFA] shadow-xl shadow-[#101E36]/10"
          />
        </figure>
      )}

      {/* BODY: contents rail + article */}
      <div className="max-w-[1040px] mx-auto px-5 sm:px-6 pt-10 lg:pt-16 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6 max-h-[calc(100vh-7rem)] overflow-y-auto pr-1">
            {tocItems.length > 0 && (
              <nav aria-label="Table of contents">
                <h2 className="font-display font-bold text-sm text-[#101E36] mb-3">On this page</h2>
                <ul className="border-l border-[#E8EDF4] ml-px">{tocLinks()}</ul>
              </nav>
            )}
            <p className="text-sm text-[#52647A]">{Math.round(progress * 100)}% read</p>
          </div>
        </aside>

        <div className="min-w-0 max-w-[720px]">
          {tocItems.length > 0 && (
            <details className="group lg:hidden mb-8 rounded-xl border border-[#D5DEEA] bg-[#F7F9FC]">
              <summary className={`flex list-none items-center justify-between p-4 text-sm font-bold text-[#101E36] cursor-pointer ${focusRing}`}>
                On this page
                <ChevronDown size={18} className="group-open:rotate-180 transition-transform" />
              </summary>
              <ul className="mx-4 mb-4 border-l border-[#D5DEEA]">
                {tocLinks((e) => e.currentTarget.closest("details").removeAttribute("open"))}
              </ul>
            </details>
          )}

          <article ref={articleRef} className="space-y-12 sm:space-y-14 text-[#3D4F66] text-base sm:text-[17px] leading-[1.75]">
            {sections.map((section) => {
              const heading = section.title && <h2 className={h2Class}>{section.title}</h2>;

              switch (section.type || "content") {
                case "lead":
                  return (
                    <p key={section.id} id={section.id} className={`${sectionClass} text-lg sm:text-[22px] leading-relaxed text-[#101E36]`}>
                      {section.content}
                    </p>
                  );

                case "content":
                  return (
                    <section key={section.id} id={section.id} className={sectionClass}>
                      {heading}
                      {hasImage(section.image) && (
                        <img
                          src={section.image}
                          alt={section.imageAlt || section.title || post.title}
                          loading="lazy"
                          onError={() => markBroken(section.image)}
                          className="w-full max-h-96 object-cover rounded-xl mb-6"
                        />
                      )}
                      {section.content && (
                        <div className="space-y-3">{formatMarkdown(section.content)}</div>
                      )}
                      {Array.isArray(section.bullets) && section.bullets.length > 0 && (
                        <ul className="mt-4 space-y-2.5 text-[#3D4F66]">
                          {section.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#F65408] shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  );

                case "table": {
                  const { headers, rows } = section.tableData;
                  return (
                    <section key={section.id} id={section.id} className={sectionClass}>
                      {heading}
                      {section.description && <p className="mb-5">{section.description}</p>}

                      {/* Phones: each row becomes a readable block, no sideways scrolling */}
                      <div className="sm:hidden divide-y divide-[#E8EDF4] border-y-2 border-y-[#101E36]">
                        {rows.map((row, rIdx) => (
                          <div key={rIdx} className="py-4">
                            <p className="font-bold text-[#101E36]">{row[0]}</p>
                            <dl className="mt-2 space-y-1 text-sm">
                              {row.slice(1).map((cell, cIdx) => (
                                <div key={cIdx} className="flex justify-between gap-4">
                                  <dt className="text-[#52647A]">{headers[cIdx + 1]}</dt>
                                  <dd className="text-right font-semibold text-[#101E36]">{cell}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        ))}
                      </div>

                      <div className="hidden sm:block overflow-x-auto">
                        <table className="w-full text-left text-[15px] leading-snug border-b-2 border-[#101E36]">
                          <thead>
                            <tr className="border-b-2 border-[#101E36] text-[#101E36]">
                              {headers.map((h, i) => (
                                <th key={i} scope="col" className="px-3 py-3 font-bold align-bottom">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E8EDF4]">
                            {rows.map((row, rIdx) => (
                              <tr key={rIdx} className="even:bg-[#F7F9FC]">
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className={`px-3 py-3.5 align-top ${cIdx === 0 ? "font-bold text-[#101E36]" : ""}`}>
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  );
                }

                case "steps":
                  return (
                    <section key={section.id} id={section.id} className={sectionClass}>
                      {heading}
                      <ol>
                        {section.steps.map((s, idx) => (
                          <li key={idx} className="group relative flex gap-5 pb-8 last:pb-0">
                            <span aria-hidden="true" className="absolute left-5 top-10 bottom-0 w-0.5 bg-[#DCEBFA] group-last:hidden" />
                            <span className="w-10 h-10 shrink-0 rounded-full bg-[#083F9B] text-white text-sm font-bold flex items-center justify-center">
                              {s.step}
                            </span>
                            <div className="pt-1.5">
                              <h3 className="font-display font-bold text-lg leading-snug text-[#101E36]">{s.title}</h3>
                              <p className="mt-1 text-[15px] leading-relaxed">{s.desc}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </section>
                  );

                case "documents":
                  return (
                    <section key={section.id} id={section.id} className={sectionClass}>
                      {heading}
                      <div className="grid sm:grid-cols-2 gap-8">
                        {[
                          { items: section.businessDocs, title: "Business & KYC records", Icon: FileText, tone: "text-[#087F32]" },
                          { items: section.systemDocs, title: "Technical & project records", Icon: Landmark, tone: "text-[#F65408]" },
                        ].map(({ items, title, Icon, tone }) => items && (
                          <div key={title}>
                            <h3 className="flex items-center gap-2 pb-3 border-b-2 border-[#101E36] font-display font-bold text-base text-[#101E36]">
                              <Icon size={18} className={tone} /> {title}
                            </h3>
                            <ul className="divide-y divide-[#E8EDF4] text-[15px] leading-snug">
                              {items.map((doc, dIdx) => (
                                <li key={dIdx} className="flex items-start gap-3 py-3">
                                  <CheckCircle2 size={17} className={`shrink-0 mt-0.5 ${tone}`} />
                                  <span>{doc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  );

                case "cards":
                  return (
                    <section key={section.id} id={section.id} className={sectionClass}>
                      {heading}
                      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                        {section.cards.map((c, cIdx) => (
                          <div key={cIdx} className="border-t-2 border-[#083F9B] pt-4">
                            <h3 className="font-display font-bold text-lg leading-snug text-[#101E36]">{c.title}</h3>
                            <p className="mt-1.5 text-[15px] leading-relaxed">{c.desc}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  );

                case "callout": {
                  const warn = section.calloutType === "warning";
                  const Icon = warn ? AlertTriangle : Info;
                  return (
                    <section key={section.id} id={section.id} className={sectionClass}>
                      {heading}
                      <div className={`rounded-r-xl border-l-4 p-5 sm:p-6 ${warn ? "border-rose-600 bg-rose-50" : "border-[#083F9B] bg-[#EEF5FD]"}`}>
                        <p className="flex items-center gap-2 mb-3 font-bold text-[#101E36]">
                          <Icon size={19} className={warn ? "text-rose-600" : "text-[#083F9B]"} />
                          {warn ? "Caution and common pitfalls" : "Important advisory notice"}
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed text-[#101E36]">
                          {section.items.map((item, idx) => <li key={idx}>{item}</li>)}
                        </ul>
                      </div>
                    </section>
                  );
                }

                case "list":
                  return (
                    <section key={section.id} id={section.id} className={sectionClass}>
                      {heading}
                      {section.content && <p className="mb-3">{section.content}</p>}
                      <ul className="divide-y divide-[#E8EDF4] border-y border-[#E8EDF4]">
                        {section.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 py-3.5 leading-relaxed">
                            <CheckCircle2 size={18} className="text-[#087F32] shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );

                default:
                  return null;
              }
            })}

            {/* FAQ ACCORDION */}
            {post.faqs && post.faqs.length > 0 && (
              <section id="faqs" className={sectionClass}>
                <h2 className={h2Class}>Frequently asked questions</h2>
                <div className="divide-y divide-[#E8EDF4] border-t-2 border-[#101E36] border-b border-b-[#E8EDF4]">
                  {post.faqs.map((faq, fIdx) => {
                    const isOpen = openFaqIndex === fIdx;
                    return (
                      <div key={fIdx}>
                        <h3>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                            aria-expanded={isOpen}
                            aria-controls={`faq-${fIdx}`}
                            className={`w-full py-5 flex items-center justify-between gap-4 text-left font-semibold leading-snug text-[#101E36] hover:text-[#0961C8] cursor-pointer ${focusRing}`}
                          >
                            <span>{faq.q}</span>
                            {isOpen
                              ? <ChevronUp size={20} className="shrink-0 text-[#0961C8]" />
                              : <ChevronDown size={20} className="shrink-0 text-[#52647A]" />}
                          </button>
                        </h3>
                        <div id={`faq-${fIdx}`} hidden={!isOpen} className="pb-5 pr-9 text-[15px]">
                          {faq.a}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Legal Disclaimer */}
            <p className="border-t border-[#E8EDF4] pt-5 text-[13px] leading-relaxed text-[#52647A]">
              <strong className="text-[#101E36]">Disclaimer:</strong> This article is intended for general informational purposes and reflects regulatory/scheme guidelines current as of August 2026. Official scheme guidelines, statutory fees, and lending policies are subject to updates by government authorities and financial institutions.
            </p>
          </article>

          <div className="mt-10 rounded-xl bg-[#F1F5FB] p-5">
            <p className="font-display font-bold text-sm text-[#101E36] mb-3">Share this guide</p>
            {shareButtons}
          </div>
        </div>
      </div>

      {/* RELATED POSTS: every card has the same media slot, with or without a photo */}
      {relatedPosts.length > 0 && (
        <div className="max-w-[1040px] mx-auto px-5 sm:px-6 mt-20 pt-12 border-t border-[#E8EDF4]">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-7">
            <h2 className="font-display font-bold text-2xl text-[#101E36]">Related guides</h2>
            <Link to="/blogs" className={`text-sm font-bold text-[#0961C8] hover:underline underline-offset-4 ${focusRing}`}>
              View all guides
            </Link>
          </div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {relatedPosts.map((rel) => {
              const image = rel.coverImage || rel.image;
              return (
                <li key={rel.id}>
                  <Link to={`/blog/${rel.slug}`} className={`group block rounded-xl ${focusRing}`}>
                    {hasImage(image) ? (
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        onError={() => markBroken(image)}
                        className="w-full aspect-[16/9] object-cover rounded-xl bg-[#DCEBFA]"
                      />
                    ) : (
                      <div aria-hidden="true" className="w-full aspect-[16/9] rounded-xl bg-[#083F9B] p-5 flex items-end">
                        <span className="font-display font-bold text-xl leading-tight text-white">{rel.category}</span>
                      </div>
                    )}
                    <h3 className="mt-4 font-display font-bold text-lg leading-snug text-[#101E36] group-hover:text-[#0961C8] transition-colors line-clamp-3">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52647A] line-clamp-2">{rel.excerpt}</p>
                    <p className="mt-3 text-xs font-semibold text-[#52647A]">{rel.readTime}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}