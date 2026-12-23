import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle2, FileCheck2 } from 'lucide-react';
import { QUALITY_HIGHLIGHTS, STATS, WHY_CHOOSE_PRV } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import { SouthIndiaMap } from './SouthIndiaMap';

gsap.registerPlugin(ScrollTrigger);

export function QualityStatsSection({ reducedMotion }) {
    const sectionRef = useRef(null);
    const pipeRowARef = useRef(null);
    const pipeRowBRef = useRef(null);

    useEffect(() => {
        if (reducedMotion) {
            document.querySelectorAll('.stat-counter').forEach((el) => {
                el.textContent = el.dataset.target + (el.dataset.suffix || '');
            });
            return;
        }

        const ctx = gsap.context(() => {
            if (pipeRowARef.current) {
                gsap.to(pipeRowARef.current, {
                    xPercent: -9,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
            if (pipeRowBRef.current) {
                gsap.to(pipeRowBRef.current, {
                    xPercent: 9,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }

            gsap.fromTo(
                '.stat-card-reveal',
                { y: 18 },
                {
                    y: 0,
                    duration: 0.65,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: '.stats-grid-wrap',
                        start: 'top 86%',
                        once: true,
                    },
                }
            );

            gsap.utils.toArray('.stat-counter').forEach((el) => {
                const target = Number(el.dataset.target);
                const suffix = el.dataset.suffix || '';
                const obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 1.5,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        once: true,
                    },
                    onUpdate: () => {
                        el.textContent = `${Math.round(obj.val)}${suffix}`;
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="quality"
            ref={sectionRef}
            className="relative overflow-hidden bg-[#111111] py-24 text-white sm:py-32"
        >
            {/* Balanced charcoal concrete lighting + subtle RCC pipe parallax silhouettes */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.09]"
                style={{
                    backgroundImage: `url(${assetUrl('assets/textures/concrete_diff.jpg')})`,
                    backgroundSize: '420px 420px',
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(232,117,36,0.12),transparent_48%),radial-gradient(circle_at_82%_62%,rgba(166,166,166,0.12),transparent_52%)]"
            />
            <div
                ref={pipeRowARef}
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 top-16 flex gap-12 opacity-[0.14]"
            >
                {[0, 1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="relative h-56 w-56 rounded-full border-[26px] border-[#A6A6A6]/60 shadow-[inset_0_0_45px_rgba(0,0,0,0.8),0_0_45px_rgba(232,117,36,0.15)] sm:h-72 sm:w-72"
                    >
                        <div className="absolute inset-5 rounded-full border border-white/15" />
                    </div>
                ))}
            </div>
            <div
                ref={pipeRowBRef}
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 bottom-44 flex gap-12 opacity-[0.14]"
            >
                {[0, 1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="relative h-52 w-52 rounded-full border-[24px] border-[#A6A6A6]/55 shadow-[inset_0_0_45px_rgba(0,0,0,0.8),0_0_40px_rgba(232,117,36,0.14)] sm:h-64 sm:w-64"
                    >
                        <div className="absolute inset-5 rounded-full border border-[#E87524]/25" />
                    </div>
                ))}
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                {/* Quality & Bureau Veritas Certification Block */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/40 bg-[#E87524]/15 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            <Award className="h-3.5 w-3.5" />
                            Quality &amp; Bureau Veritas
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                            QUALITY YOU CAN BUILD ON.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-[#A6A6A6]">
                            Every RCC pipe and precast unit reflects over three decades of manufacturing discipline,
                            supported by Bureau Veritas Certifications and consistent process-level inspection.
                        </p>

                        <ul className="mt-7 space-y-3">
                            {QUALITY_HIGHLIGHTS.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-white/95 sm:text-base">
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Dedicated Bureau Veritas Certification Showcase Area (no fabricated cert numbers/dates) */}
                    <div className="lg:col-span-6">
                        <div className="glass-charcoal relative overflow-hidden rounded-3xl p-7 shadow-2xl sm:p-9">
                            <div className="flex items-center gap-4">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#E87524] text-white shadow-lg">
                                    <FileCheck2 className="h-8 w-8" />
                                </div>
                                <div>
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                        Quality Assurance
                                    </div>
                                    <h3 className="font-display text-2xl font-extrabold text-white">
                                        Bureau Veritas Certifications
                                    </h3>
                                </div>
                            </div>

                            <p className="mt-5 text-sm leading-relaxed text-[#d0d0d0]">
                                Our commitment to quality is supported by Bureau Veritas Certifications across our
                                concrete drainage pipes, spun pipes, Hume pipes, and precast infrastructure products.
                            </p>

                            <div className="relative mt-6 rounded-2xl border border-dashed border-[#E87524]/45 bg-[#15171b]/80 p-6 text-center shadow-inner">
                                <span className="absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-[#E87524]/70" />
                                <span className="absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-[#E87524]/70" />
                                <span className="absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-[#E87524]/70" />
                                <span className="absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-[#E87524]/70" />
                                <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#E87524]">
                                    <Award className="h-5 w-5" />
                                </div>
                                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#E87524]">
                                    Official Certification Display Area
                                </div>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#b8b8b8]">
                                    Dedicated frame reserved for official Bureau Veritas certification artwork supplied
                                    by PRV Spun Pipe.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Choose PRV Spun Pipe — Enhanced Company Presence & 4 Engineering Pillars */}
                <div className="mt-24">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-7">
                            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                Why Choose PRV Spun Pipe
                            </span>
                            <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-white sm:text-4xl">
                                PROVEN PRESENCE ACROSS SOUTH INDIA
                            </h3>
                            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#d4d4d4] sm:text-base">
                                {WHY_CHOOSE_PRV.paragraph}
                            </p>
                        </div>

                        {/* Authentic RCC Concrete Pipe Photography Highlight */}
                        <div className="lg:col-span-5">
                            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/15 bg-[#1b1e23] shadow-2xl">
                                <img
                                    src={assetUrl('assets/underground-rcc-installation.png')}
                                    alt="PRV Spun Pipes RCC concrete pipe installation along highway corridor"
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent" />
                                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
                                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E87524]">
                                        TN · AP · KL · KA
                                    </span>
                                    <span className="rounded-full border border-white/20 bg-[#111111]/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                                        IS 458:2003 · 30+ Years
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Four Professional Content Highlights */}
                    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {WHY_CHOOSE_PRV.highlights.map((item) => (
                            <div
                                key={item.num}
                                className="group rounded-3xl border border-white/12 bg-[#1c1f24]/95 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E87524]/70"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E87524]/15 font-mono text-sm font-extrabold text-[#E87524] ring-1 ring-[#E87524]/35">
                                        {item.num}
                                    </span>
                                    <span className="h-0.5 w-8 rounded-full bg-white/15 transition-colors group-hover:bg-[#E87524]" />
                                </div>
                                <h4 className="mt-4 font-display text-base font-extrabold uppercase tracking-tight text-white">
                                    {item.title}
                                </h4>
                                <p className="mt-2 text-xs leading-relaxed text-[#b8b8b8] sm:text-sm">
                                    {item.detail}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Verified Metric Cards with Animated Counters */}
                    <div className="stats-grid-wrap mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {STATS.map((st) => (
                            <div
                                key={st.label}
                                className="stat-card-reveal group relative overflow-hidden rounded-3xl border border-white/12 bg-[#202020]/95 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E87524]/60"
                            >
                                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#E87524]/12 blur-xl transition-transform duration-500 group-hover:scale-150" />
                                {st.value !== null ? (
                                    <div
                                        className="stat-counter font-display text-5xl font-extrabold tracking-tight text-[#E87524] sm:text-6xl"
                                        data-target={st.value}
                                        data-suffix={st.suffix}
                                    >
                                        0{st.suffix}
                                    </div>
                                ) : (
                                    <div className="font-display text-5xl font-extrabold tracking-tight text-[#E87524] sm:text-6xl">
                                        {st.display}
                                    </div>
                                )}
                                <div className="mt-2 font-mono text-xs font-bold uppercase tracking-widest text-white">
                                    {st.label}
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">{st.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interactive 4-State Service Footprint — 3D South India Map */}
                <SouthIndiaMap reducedMotion={reducedMotion} />
            </div>
        </section>
    );
}
