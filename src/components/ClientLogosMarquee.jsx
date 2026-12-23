import React from 'react';
import { CLIENT_LOGOS } from '../data/siteData';

export function ClientLogosMarquee({ reducedMotion }) {
    const renderCard = (client, key) => (
        <a
            key={key}
            href={client.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${client.name}`}
            title={client.name}
            className="group flex h-24 w-48 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white px-6 py-4 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:border-[#E87524] hover:shadow-[0_16px_38px_-12px_rgba(232,117,36,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87524] sm:h-28 sm:w-56 sm:px-7"
        >
            <img
                src={client.logo}
                alt={`${client.name} logo`}
                loading="lazy"
                draggable="false"
                className={`${client.scaleClass} w-auto max-w-full object-contain transition-all duration-300 group-hover:brightness-105 ${
                    client.monochromeWhite ? 'brightness-0 opacity-90 group-hover:opacity-100' : ''
                }`}
            />
        </a>
    );

    return (
        <section
            id="clients"
            aria-labelledby="clients-heading"
            className="relative overflow-hidden border-y border-[#E87524]/25 bg-gradient-to-b from-[#16181c] via-[#1c1f24] to-[#14161a] py-20 text-white sm:py-24"
        >
            {/* Subtle glowing orange highlight behind heading */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-56 w-[680px] max-w-full -translate-x-1/2 rounded-full bg-[#E87524]/14 blur-[95px]"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-5 text-center sm:px-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/45 bg-[#E87524]/12 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E87524]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E87524] shadow-[0_0_8px_#E87524]" />
                    Client &amp; Project Partners
                </span>
                <h2
                    id="clients-heading"
                    className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                    TRUSTED BY INDUSTRY LEADERS
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#c6cbd2] sm:text-base">
                    Projects we have worked on in collaboration with some of India&apos;s leading real estate and
                    infrastructure companies.
                </p>
            </div>

            {/* Seamless scrolling logo marquee (responsive grid fallback when reduced motion is enabled) */}
            {reducedMotion ? (
                <div className="relative z-10 mx-auto mt-12 grid max-w-6xl grid-cols-2 place-items-center gap-4 px-5 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 sm:px-8">
                    {CLIENT_LOGOS.map((client) => renderCard(client, client.id))}
                </div>
            ) : (
                <div className="client-marquee-wrap relative z-10 mt-12 overflow-x-auto overflow-y-hidden py-3 [scrollbar-width:none] sm:overflow-hidden [&::-webkit-scrollbar]:hidden">
                    {/* Edge fade masks for seamless entrance/exit */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-20 bg-gradient-to-r from-[#181a1f] to-transparent sm:block sm:w-32"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-20 bg-gradient-to-l from-[#181a1f] to-transparent sm:block sm:w-32"
                    />

                    <div className="animate-client-marquee items-center">
                        <div className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
                            {CLIENT_LOGOS.map((client) => renderCard(client, `track-a-${client.id}`))}
                        </div>
                        <div className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7" aria-hidden="true">
                            {CLIENT_LOGOS.map((client) => renderCard(client, `track-b-${client.id}`))}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
