import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const achievements = [
    {
        id: "01",
        name: "Vandana Tours & Travels",
        client: "Dhananjay",
        designation: "Owner, Vandana Tours & Travels",
        category: "Funding Success",
        figures: [
            { amount: "₹6 Crore", label: "Equity Funding" },
            { amount: "₹3 Crore", label: "Debt Funding" },
        ],
        total: "₹9 Crore",
        work: "Equity fundraising, debt funding and funding facilitation.",
        testimonial:
            "Artho Vista exceeded all expectations. After struggling with multiple firms, they helped Vandana Tours and Travels secure ₹6 crore in equity funding and an additional ₹3 crore in debt on favorable terms. The operational team was sharp, and special thanks to Miss Aayushi Bhardwaj for her outstanding leadership and support throughout. Truly a game-changing partnership!",
    },
    {
        id: "02",
        name: "Rama Services",
        client: "Ashit Ranjan",
        designation: "Owner, Rama Services",
        category: "Investment Success",
        figures: [{ amount: "₹40 Lakhs", label: "Investment Secured" }],
        total: null,
        work: "Investment facilitation and business infrastructure funding support.",
        testimonial:
            "Partnering with Artho Vista was a game-changer. Their expertise and guidance helped us secure an investment of ₹40 lakhs, which laid the foundation for our business infrastructure. The entire process was smooth, professional, and incredibly supportive. We couldn't have asked for a better team to work with during such a crucial phase of our journey.",
    },
    {
        id: "03",
        name: "Sarweshwari Group",
        client: "Anil Jaiswal",
        designation: "Founder & MD, Sarweshwari Group",
        category: "Investor Readiness",
        figures: [],
        total: null,
        work:
            "Investor-readiness preparation, documentation and compliance support for approaching leading VCs in India.",
        testimonial:
            "Artho Vista helped Sarweshwari Group get fully prepared with all the essential documents and compliance materials required to approach top VCs in India. Their attention to detail and strategic guidance gave us the confidence to move forward.\n\nBig thanks to the entire team for their unwavering support and direction throughout the process.",
    },
];

// Seconds taken by one page turn
const FLIP_DURATION = 1.2;

function useMediaQuery(query) {
    const [matches, setMatches] = useState(
        () => typeof window !== "undefined" && window.matchMedia(query).matches
    );

    useEffect(() => {
        const media = window.matchMedia(query);
        const update = () => setMatches(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, [query]);

    return matches;
}

/* LEFT PAGE - Achievement */
function AchievementPage({ item }) {
    return (
        <div className="diary-page diary-paper relative flex h-full flex-col justify-between px-5 py-5 sm:px-9 sm:py-8 lg:px-11 lg:py-10">
            <div className="relative">
                <div className="mb-3 flex items-center justify-between sm:mb-5">
                    <span className="font-['Manrope'] text-[9px] font-bold uppercase tracking-[0.2em] text-[#263B5C]">
                        A Story of Progress
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B65C27]/40 font-serif text-sm italic text-[#B65C27]">
                        {item.id}
                    </span>
                </div>

                <div className="mb-3 h-[2px] w-12 bg-gradient-to-r from-[#F65408] via-[#FF8A24] to-[#C94308]" />

                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.17em] text-[#8B7962]">
                    {item.category}
                </p>

                <h3 className="font-display max-w-md text-2xl font-black leading-tight text-[#17243D] sm:text-3xl lg:text-[34px]">
                    {item.name}
                </h3>

                {item.figures.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 sm:mt-6 sm:gap-x-8 sm:gap-y-4">
                        {item.figures.map((figure) => (
                            <div key={figure.label} className="border-l-2 border-[#FF8A24] pl-3">
                                <p className="highlight bg-clip-text font-serif text-2xl font-semibold tracking-tight text-transparent sm:text-4xl">
                                    {figure.amount}
                                </p>
                                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#77766D]">
                                    {figure.label}
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="mt-4 inline-flex sm:mt-6 items-center gap-3 border border-[#D7C8B4] bg-[#EFE8DA] px-4 py-3">
                        <span className="font-serif text-2xl text-[#263B5C]">✓</span>
                        <div>
                            <p className="text-lg text-[#17243D]">Investor Ready</p>
                            <p className="text-[9px] uppercase tracking-wider text-[#80786C]">
                                Documentation & Compliance
                            </p>
                        </div>
                    </div>
                )}

                {item.total && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-3 border-t border-[#DED7C9] pt-3 sm:mt-5 sm:pt-4">
                        <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#77766D]">
                            Total Funding
                        </span>
                        <span className="font-serif text-2xl font-semibold text-[#17243D] sm:text-3xl">
                            {item.total}
                        </span>
                    </div>
                )}
            </div>

            <div className="relative mt-4 border-t border-[#DED7C9] pt-3 sm:mt-7 sm:pt-5">
                <p className="text-xs leading-5 text-[#64665F] sm:leading-6">
                    <span className="font-bold text-[#263B5C]">Our Work:</span> {item.work}
                </p>

                <div className="mt-3 flex items-center justify-between gap-3 sm:mt-5">
                    <div>
                        <p className="text-lg text-[#17243D]">{item.client}</p>
                        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#858073]">
                            {item.designation}
                        </p>
                    </div>
                    <span className="font-serif text-xs italic text-[#A78347]">Artho Vista</span>
                </div>
            </div>
        </div>
    );
}

/* RIGHT PAGE - Testimonial */
function TestimonialPage({ item }) {
    return (
        <div className="diary-page diary-navy relative flex h-full flex-col justify-between overflow-hidden px-6 py-7 text-white sm:px-9 sm:py-8 lg:px-11 lg:py-10">
            <div className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -right-5 -top-9 h-36 w-36 rounded-full border border-white/[0.07]" />
            {/* Gold inner frame */}
            <div className="pointer-events-none absolute inset-3 border border-[#D9C7AD]/20" />

            <div className="relative">
                <div className="mb-3 flex items-center justify-between sm:mb-5">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F6A15B]">
                        Words from our Clients
                    </span>
                    <Quote size={22} className="text-[#FF9A46]" />
                </div>

                <div className="mb-4 h-[2px] w-12 bg-gradient-to-r from-[#F65408] via-[#FF8A24] to-[#C94308]" />

                <p className="whitespace-pre-line font-serif text-sm leading-[1.7] text-[#F5F1E8] sm:text-lg sm:leading-[1.8]">
                    “{item.testimonial}”
                </p>
            </div>

            <div className="relative mt-4 border-t border-white/15 pt-3 sm:mt-7 sm:pt-5">
                <p className="font-serif text-xl text-white">{item.client}</p>
                <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#D0D7E0]">
                    {item.designation}
                </p>

                <div className="mt-5 hidden items-center gap-2 sm:flex">
                    <span className="h-[2px] w-7 bg-gradient-to-r from-[#F65408] to-[#FF8A24]" />
                    <span className="font-serif text-xs italic text-[#D9C7AD]">
                        A partnership worth remembering
                    </span>
                </div>
            </div>
        </div>
    );
}

/* One page, used on phones and tablets (side 0 = story, 1 = client's words) */
function SinglePage({ item, side }) {
    return side === 0 ? <AchievementPage item={item} /> : <TestimonialPage item={item} />;
}

/* Two pages side by side on desktop; on smaller screens they share one spot */
function Spread({ left, right, className = "" }) {
    return (
        <div className={`grid grid-cols-1 lg:grid-cols-2 [&>*]:[grid-area:1/1] lg:[&>*]:[grid-area:auto] ${className}`}>
            <AchievementPage item={left} />
            <TestimonialPage item={right} />
        </div>
    );
}

/* Drives one page turn from 0 to 1, then reports that it has landed */
function useFlip(duration, onDone) {
    const progress = useMotionValue(0);

    useEffect(() => {
        const controls = animate(progress, 1, {
            duration,
            ease: [0.45, 0.05, 0.25, 1],
            onComplete: onDone,
        });
        return () => controls.stop();
        // Runs once: every turn mounts a fresh page
    }, []);

    return progress;
}

/* Desktop: one sheet with two printed sides turns over the spine */
function DesktopLeaf({ previous, active, isNext, onDone }) {
    const progress = useFlip(FLIP_DURATION, onDone);
    const rotateY = useTransform(progress, [0, 1], [0, isNext ? -180 : 180]);
    const shadeOut = useTransform(progress, [0, 0.5, 1], [0, 1, 1]);
    const shadeIn = useTransform(progress, [0, 0.5, 1], [1, 1, 0]);
    const cast = useTransform(progress, [0, 0.45, 1], [0, 1, 0]);

    return (
        <>
            {/* Shadow cast by the lifted page */}
            <motion.div
                className={`diary-cast ${isNext ? "cast-right" : "cast-left"}`}
                style={{ opacity: cast }}
            />
            <motion.div
                className={`diary-leaf ${isNext ? "leaf-next" : "leaf-prev"}`}
                style={{ rotateY, originX: isNext ? 0 : 1 }}
                aria-hidden="true"
            >
                <div className={`diary-face ${isNext ? "is-right" : "is-left"}`}>
                    {isNext ? (
                        <TestimonialPage item={previous} />
                    ) : (
                        <AchievementPage item={previous} />
                    )}
                    <motion.div className="diary-shade" style={{ opacity: shadeOut }} />
                </div>
                <div className={`diary-face diary-back ${isNext ? "is-left" : "is-right"}`}>
                    {isNext ? (
                        <AchievementPage item={active} />
                    ) : (
                        <TestimonialPage item={active} />
                    )}
                    <motion.div className="diary-shade" style={{ opacity: shadeIn }} />
                </div>
            </motion.div>
        </>
    );
}

/* Phones and tablets: the page swings on its left edge */
function MobileLeaf({ item, side, isNext, onDone }) {
    const progress = useFlip(0.9, onDone);
    const rotateY = useTransform(progress, [0, 1], isNext ? [0, -100] : [-100, 0]);
    const opacity = useTransform(progress, [0, 0.3, 0.7, 1], isNext ? [1, 1, 1, 0] : [0, 1, 1, 1]);

    return (
        <motion.div
            className="diary-mobile-leaf"
            style={{ rotateY, opacity, originX: 0 }}
            aria-hidden="true"
        >
            <SinglePage item={item} side={side} />
        </motion.div>
    );
}

export default function Achievements() {
    // `from` is set only while a page is turning. `side` matters only below desktop.
    const [view, setView] = useState({ index: 0, side: 0, from: null, direction: "next" });

    const isDesktop = useMediaQuery("(min-width: 1024px)");

    const total = achievements.length;
    const { index, side, from, direction } = view;
    const flipping = from !== null;
    const isNext = direction === "next";

    const active = achievements[index];
    const previous = flipping ? achievements[from.index] : active;

    const goTo = (target, targetSide, dir) => {
        // Ignore clicks until the current page has landed
        if (flipping || (target === index && (isDesktop || targetSide === side))) return;
        setView({ index: target, side: targetSide, from: { index, side }, direction: dir });
    };

    const nextSlide = () => {
        if (!isDesktop && side === 0) goTo(index, 1, "next");
        else goTo((index + 1) % total, 0, "next");
    };

    const previousSlide = () => {
        const before = (index - 1 + total) % total;
        if (isDesktop) goTo(before, 0, "prev");
        else if (side === 1) goTo(index, 0, "prev");
        else goTo(before, 1, "prev");
    };

    const finishFlip = () => setView((current) => ({ ...current, from: null }));

    // Click the right page to go forward, the left page to go back
    const handleBookClick = (event) => {
        const box = event.currentTarget.getBoundingClientRect();
        const clickedLeft =
            isDesktop &&
            event.detail > 0 && // keyboard "clicks" always go forward
            event.clientX < box.left + box.width / 2;

        if (clickedLeft) previousSlide();
        else nextSlide();
    };

    // Pages lying flat underneath the turning page (desktop)
    const underLeft = flipping && isNext ? previous : active;
    const underRight = flipping && !isNext ? previous : active;

    // The single page underneath (phones and tablets)
    const under = flipping && !isNext ? { item: previous, side: from.side } : { item: active, side };
    const turning = flipping && isNext ? { item: previous, side: from.side } : { item: active, side };

    return (
        <section
            id="achievements"
            className="relative overflow-hidden bg-[#F2EFE6] py-8 sm:py-14 lg:py-16"
        >
            <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full border border-[#D8D0BE]/50" />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                {/* Heading */}
                <div className="mb-7 sm:mb-10">
                    <div className="mb-3 flex items-center gap-3">
                        <span className="h-px w-8 bg-gradient-to-r from-[#F65408] to-[#FF8A24]" />
                        <span className="font-['Manrope'] text-[10px] font-bold uppercase tracking-[0.22em] text-[#263B5C]">
                            Our Impact · 2026
                        </span>
                    </div>

                    <h2 className="headline font-display text-2xl font-black leading-tight text-[#17243D] sm:text-4xl lg:text-[46px]">
                        Our Achievements
                        <span className="highlight ml-2 italic">Over the Last 6 Months</span>
                    </h2>

                    <p className="mt-2 font-['Manrope'] text-xs text-[#77766D] sm:text-sm">
                        Real partnerships. Meaningful milestones. Businesses moving forward.
                    </p>
                </div>

                {/* Diary */}
                <div className="relative mx-auto max-w-6xl">
                    <div className="diary-floor" />
                    <div className="diary-cover" />
                    <div className="diary-edges" />

                    <div
                        className="diary-book relative cursor-pointer select-none"
                        onClick={handleBookClick}
                    >
                        {/* Invisible copies of every slide keep the book at one fixed height */}
                        <div className="invisible grid" aria-hidden="true">
                            {achievements.map((item) => (
                                <Spread
                                    key={item.id}
                                    left={item}
                                    right={item}
                                    className="[grid-area:1/1]"
                                />
                            ))}
                        </div>

                        {isDesktop ? (
                            <Spread left={underLeft} right={underRight} className="absolute inset-0" />
                        ) : (
                            <div className="absolute inset-0">
                                <SinglePage item={under.item} side={under.side} />
                            </div>
                        )}

                        {flipping && isDesktop && (
                            <DesktopLeaf
                                key={`${from.index}-${index}`}
                                previous={previous}
                                active={active}
                                isNext={isNext}
                                onDone={finishFlip}
                            />
                        )}

                        {flipping && !isDesktop && (
                            <MobileLeaf
                                key={`${from.index}-${from.side}-${index}-${side}`}
                                item={turning.item}
                                side={turning.side}
                                isNext={isNext}
                                onDone={finishFlip}
                            />
                        )}

                        <div className="diary-ribbon" />

                        {/* Folded corner (also the keyboard way to turn) */}
                        <button
                            type="button"
                            aria-label="Turn to next page"
                            className="diary-corner"
                        />
                    </div>
                </div>

                <p className="mt-7 text-center font-['Manrope'] text-[11px] text-[#77766D] lg:hidden">
                    {side === 0 ? "Tap the page to read their words" : "Tap the page for the next story"}
                </p>

                {/* Navigation */}
                <div className="mx-auto mt-3 flex max-w-6xl lg:mt-8 items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                        <span className="font-['Manrope'] text-[10px] font-bold tracking-widest text-[#263B5C]">
                            PAGE {active.id}
                        </span>

                        <div className="ml-2 flex items-center gap-1.5">
                            {achievements.map((item, i) => (
                                <button
                                    key={item.id}
                                    onClick={() => goTo(i, 0, i < index ? "prev" : "next")}
                                    aria-label={`Go to page ${item.id}`}
                                    aria-current={index === i ? "true" : undefined}
                                    className={`h-[3px] rounded-full transition-all duration-300 ${index === i
                                            ? "w-8 bg-gradient-to-r from-[#F65408] to-[#FF8A24]"
                                            : "w-4 bg-[#C9C2B3] hover:bg-[#A78347]"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="mr-2 hidden font-['Manrope'] text-[11px] text-[#77766D] lg:inline">
                            Click a page to turn it
                        </span>
                        <button
                            onClick={previousSlide}
                            aria-label="Previous achievement"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CFC7B6] text-[#263B5C] transition hover:bg-[#263B5C] hover:text-white"
                        >
                            <ArrowLeft size={15} />
                        </button>
                        <button
                            onClick={nextSlide}
                            aria-label="Next achievement"
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F65408] via-[#FF8A24] to-[#C94308] text-white shadow-sm transition hover:brightness-110"
                        >
                            <ArrowRight size={15} />
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .diary-book { perspective: 2400px; }

                .diary-paper {
                    background:
                        repeating-linear-gradient(to bottom, transparent 0 31px, rgba(38,59,92,.045) 31px 32px),
                        #F8F5EC;
                }
                .diary-navy {
                    background: linear-gradient(135deg, #101C35, #203553 55%, #30496A);
                }

                /* Leather cover with gold stitching */
                .diary-cover {
                    position: absolute;
                    inset: -12px -14px -18px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #1E3354, #14223B 50%, #0C1528);
                    box-shadow: inset 0 1px 0 rgba(255,255,255,.12);
                }
                .diary-cover::after {
                    content: "";
                    position: absolute;
                    inset: 4px;
                    border-radius: 9px;
                    border: 1px dashed rgba(217,199,173,.35);
                }

                /* Stacked page edges give the book thickness */
                .diary-edges {
                    position: absolute;
                    inset: 0;
                    border-radius: 4px;
                    background: #EDE7D8;
                    box-shadow:
                        0 2px 0 #CFC6B1, 0 4px 0 #EDE7D8, 0 6px 0 #CFC6B1,
                        0 8px 0 #EDE7D8, 0 10px 0 #BFB59F,
                        -3px 3px 0 #E4DDCB, 3px 3px 0 #E4DDCB;
                }

                .diary-floor {
                    position: absolute;
                    left: 4%;
                    right: 4%;
                    bottom: -28px;
                    height: 40px;
                    border-radius: 50%;
                    background: rgba(18,32,55,.35);
                    filter: blur(22px);
                }

                @media (min-width: 1024px) {
                    /* Curve of the paper into the spine */
                    .diary-page::before {
                        content: "";
                        position: absolute;
                        top: 0;
                        bottom: 0;
                        width: 48px;
                        pointer-events: none;
                    }
                    .diary-paper.diary-page::before {
                        right: 0;
                        background: linear-gradient(to left, rgba(60,45,20,.24), rgba(60,45,20,.06) 40%, transparent);
                    }
                    .diary-navy.diary-page::before {
                        left: 0;
                        background: linear-gradient(to right, rgba(0,0,0,.42), rgba(255,255,255,.05) 45%, transparent);
                    }
                }

                .diary-ribbon {
                    position: absolute;
                    z-index: 10;
                    top: -12px;
                    left: calc(50% - 40px);
                    width: 16px;
                    height: 54px;
                    background: linear-gradient(90deg, #C94308, #FF8A24, #C94308);
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%);
                    pointer-events: none;
                }
                @media (max-width: 1023px) {
                    .diary-ribbon { left: auto; right: 64px; }
                }

                .diary-corner {
                    position: absolute;
                    z-index: 15;
                    right: 0;
                    bottom: 0;
                    width: 30px;
                    height: 30px;
                    background: linear-gradient(135deg, #F3EEDF 0 48%, #CFC6B1 50%, #14223B 51%);
                    border-top-left-radius: 6px;
                    transition: width .25s, height .25s;
                }
                .diary-corner:hover,
                .diary-corner:focus-visible { width: 48px; height: 48px; }

                /* Turning page */
                .diary-leaf {
                    position: absolute;
                    z-index: 20;
                    top: 0;
                    bottom: 0;
                    width: 50%;
                    transform-style: preserve-3d;
                    will-change: transform;
                }
                .leaf-next { left: 50%; }
                .leaf-prev { left: 0; }
                .diary-face {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    backface-visibility: hidden;
                    -webkit-backface-visibility: hidden;
                }
                .diary-back { transform: rotateY(180deg); }

                /* Light falling off as the page lifts and lands */
                .diary-shade {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                }
                .is-right .diary-shade {
                    background: linear-gradient(to right, rgba(0,0,0,.05), rgba(0,0,0,.45));
                }
                .is-left .diary-shade {
                    background: linear-gradient(to left, rgba(0,0,0,.05), rgba(0,0,0,.45));
                }

                .diary-cast {
                    position: absolute;
                    z-index: 12;
                    top: 0;
                    bottom: 0;
                    width: 50%;
                    pointer-events: none;
                }
                .cast-right {
                    left: 50%;
                    background: linear-gradient(to right, rgba(0,0,0,.4), transparent 80%);
                }
                .cast-left {
                    left: 0;
                    background: linear-gradient(to left, rgba(0,0,0,.4), transparent 80%);
                }

                .diary-mobile-leaf {
                    position: absolute;
                    inset: 0;
                    z-index: 20;
                    backface-visibility: hidden;
                    -webkit-backface-visibility: hidden;
                    box-shadow: 12px 0 30px rgba(0,0,0,.25);
                }
            `}</style>
        </section>
    );
}