import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import mapData from '../data/southIndiaPaths.json';

const SOUTH_INDIA_STATES = [
    {
        key: 'TN',
        num: '01',
        name: 'Tamil Nadu',
        heading: '01 – TAMIL NADU',
        description: 'Infrastructure, highway development, drainage and civil construction projects.',
        marker: [378, 838],
        labelOffset: [0, 26],
    },
    {
        key: 'AP',
        num: '02',
        name: 'Andhra Pradesh',
        heading: '02 – ANDHRA PRADESH',
        description: 'Regional infrastructure, road development and industrial construction requirements.',
        marker: [414, 736],
        labelOffset: [4, -18],
    },
    {
        key: 'KL',
        num: '03',
        name: 'Kerala',
        heading: '03 – KERALA',
        description: 'High-rainfall stormwater culverts, municipal drainage and highway upgrades.',
        marker: [321, 846],
        labelOffset: [-26, 20],
    },
    {
        key: 'KA',
        num: '04',
        name: 'Karnataka',
        heading: '04 – KARNATAKA',
        description: 'Infrastructure development, road networks and industrial construction requirements.',
        marker: [324, 734],
        labelOffset: [-22, -18],
    },
];

const CORRIDOR_LINKS = [
    ['TN', 'AP'],
    ['TN', 'KL'],
    ['TN', 'KA'],
    ['KA', 'AP'],
    ['KA', 'KL'],
];

const EXTRUSION_LAYERS = [
    { dy: 14, dx: 2, fill: '#090a0c', opacity: 0.72 },
    { dy: 10, dx: 1.4, fill: '#121418', opacity: 0.9 },
    { dy: 6, dx: 0.8, fill: '#1c1f25', opacity: 0.95 },
    { dy: 3, dx: 0.4, fill: '#262a31', opacity: 1 },
];

export function SouthIndiaMap({ reducedMotion }) {
    const [activeIdx, setActiveIdx] = useState(0);
    const [hoveredKey, setHoveredKey] = useState(null);
    const [autoPaused, setAutoPaused] = useState(false);
    const [tilt, setTilt] = useState({ rx: 14, ry: -6 });
    const stageRef = useRef(null);

    const activeState = SOUTH_INDIA_STATES[activeIdx];
    const markerByKey = Object.fromEntries(SOUTH_INDIA_STATES.map((s) => [s.key, s.marker]));

    useEffect(() => {
        if (reducedMotion || autoPaused) return;
        const timer = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % SOUTH_INDIA_STATES.length);
        }, 4200);
        return () => clearInterval(timer);
    }, [reducedMotion, autoPaused]);

    const handleSelect = (idx) => {
        setActiveIdx(idx);
        setAutoPaused(true);
    };

    const handlePointerMove = (e) => {
        if (reducedMotion || e.pointerType !== 'mouse' || !stageRef.current) return;
        const rect = stageRef.current.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({
            rx: 14 - ny * 14,
            ry: -6 + nx * 16,
        });
    };

    const handlePointerLeave = () => {
        setHoveredKey(null);
        setTilt({ rx: 14, ry: -6 });
    };

    // Build closed animated beam path around the 4 states
    const beamPath = `M ${markerByKey.TN[0]} ${markerByKey.TN[1]} Q 422 798 ${markerByKey.AP[0]} ${markerByKey.AP[1]} Q 370 718 ${markerByKey.KA[0]} ${markerByKey.KA[1]} Q 312 792 ${markerByKey.KL[0]} ${markerByKey.KL[1]} Q 348 860 ${markerByKey.TN[0]} ${markerByKey.TN[1]}`;

    return (
        <div
            className="relative mt-20 overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#14161a] via-[#101114] to-[#17191d] p-6 shadow-2xl sm:p-10 lg:p-12"
            onMouseEnter={() => setAutoPaused(true)}
            onMouseLeave={() => setAutoPaused(false)}
        >
            {/* Subtle architectural grid & ambient orange rim glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.16]"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                    maskImage: 'radial-gradient(ellipse at 65% 50%, black 25%, transparent 78%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at 65% 50%, black 25%, transparent 78%)',
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#E87524]/16 blur-[110px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 bottom-0 h-[280px] w-[280px] rounded-full bg-[#E87524]/8 blur-[95px]"
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                {/* Left: Heading, 4 State Selector, Active State Details */}
                <div className="lg:col-span-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/40 bg-[#E87524]/12 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E87524]">
                        <MapPin className="h-3.5 w-3.5" />
                        Regional Infrastructure Footprint
                    </span>

                    <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl">
                        SERVING 4 SOUTH INDIAN STATES
                    </h3>

                    <p className="mt-3 text-sm font-semibold tracking-wide text-[#E87524]">
                        Tamil Nadu · Andhra Pradesh · Kerala · Karnataka
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#b8bcc2] sm:text-[15px]">
                        Explore our regional supply coverage across civil, highway, NHAI and PWD infrastructure
                        projects.
                    </p>

                    {/* 4 Interactive State Buttons */}
                    <div className="mt-7 grid grid-cols-2 gap-3" role="tablist" aria-label="South Indian service states">
                        {SOUTH_INDIA_STATES.map((st, idx) => {
                            const isActive = idx === activeIdx;
                            return (
                                <button
                                    key={st.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => handleSelect(idx)}
                                    onMouseEnter={() => {
                                        setHoveredKey(st.key);
                                        setActiveIdx(idx);
                                    }}
                                    onMouseLeave={() => setHoveredKey(null)}
                                    className={`group relative flex items-center justify-between overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87524] ${
                                        isActive
                                            ? 'border-[#E87524] bg-gradient-to-br from-[#E87524]/25 to-[#E87524]/10 text-white shadow-[0_10px_28px_-10px_rgba(232,117,36,0.55)]'
                                            : 'border-white/10 bg-[#1a1d22]/85 text-[#cfd3d9] hover:-translate-y-0.5 hover:border-[#E87524]/45 hover:text-white'
                                    }`}
                                >
                                    <span className="font-display text-sm font-bold">{st.name}</span>
                                    <span
                                        className={`font-mono text-[11px] font-bold transition-colors ${
                                            isActive ? 'text-[#E87524]' : 'text-white/40 group-hover:text-white/75'
                                        }`}
                                    >
                                        {st.num}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Smooth Transitioning Active State Description */}
                    <div
                        key={activeState.key}
                        className="mt-6 rounded-2xl border border-white/10 bg-[#111317]/90 p-5 shadow-inner backdrop-blur-md transition-all duration-300"
                    >
                        <div className="flex items-center gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-[#E87524] shadow-[0_0_10px_#E87524]" />
                            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E87524]">
                                {activeState.heading}
                            </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#e2e5ea] sm:text-[15px]">
                            {activeState.description}
                        </p>
                    </div>
                </div>

                {/* Right: 3D-Depth Interactive South India Map Visualization */}
                <div className="lg:col-span-7">
                    <div
                        ref={stageRef}
                        onPointerMove={handlePointerMove}
                        onPointerLeave={handlePointerLeave}
                        className="relative mx-auto flex aspect-[1/1.02] w-full max-w-[540px] items-center justify-center rounded-3xl"
                        style={{ perspective: '1200px' }}
                    >
                        {/* Elliptical ground shadow beneath floating map */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-5 left-1/2 h-16 w-[74%] -translate-x-1/2 rounded-full bg-black/75 blur-2xl"
                        />

                        {/* 3D Perspective Stage */}
                        <div
                            className="relative h-full w-full transition-transform duration-500 ease-out"
                            style={{
                                transform: reducedMotion
                                    ? 'none'
                                    : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                                transformStyle: 'preserve-3d',
                            }}
                        >
                            <svg
                                viewBox={mapData.viewBox}
                                className="h-full w-full overflow-visible drop-shadow-[0_28px_36px_rgba(0,0,0,0.68)]"
                                role="img"
                                aria-label="Interactive South India supply map highlighting Tamil Nadu, Andhra Pradesh, Kerala and Karnataka"
                            >
                                <defs>
                                    <linearGradient id="prvStateActiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#ff9b52" />
                                        <stop offset="52%" stopColor="#E87524" />
                                        <stop offset="100%" stopColor="#b84d0e" />
                                    </linearGradient>
                                    <linearGradient id="prvStateBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#343942" />
                                        <stop offset="100%" stopColor="#1f2329" />
                                    </linearGradient>
                                    <linearGradient id="prvStateHoverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#464d59" />
                                        <stop offset="100%" stopColor="#2a2f38" />
                                    </linearGradient>
                                    <filter id="prvOrangeGlow" x="-35%" y="-35%" width="170%" height="170%">
                                        <feGaussianBlur stdDeviation="6" result="blur" />
                                        <feMerge>
                                            <feMergeNode in="blur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                    <filter id="prvPinGlow" x="-80%" y="-80%" width="260%" height="260%">
                                        <feGaussianBlur stdDeviation="3.5" result="blur" />
                                        <feMerge>
                                            <feMergeNode in="blur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                {/* Subtle radar rings centered beneath peninsula */}
                                <g opacity="0.28">
                                    <ellipse
                                        cx="385"
                                        cy="785"
                                        rx="168"
                                        ry="152"
                                        fill="none"
                                        stroke="#E87524"
                                        strokeOpacity="0.35"
                                        strokeWidth="0.9"
                                        strokeDasharray="4 6"
                                    />
                                    <ellipse
                                        cx="385"
                                        cy="785"
                                        rx="124"
                                        ry="112"
                                        fill="none"
                                        stroke="#ffffff"
                                        strokeOpacity="0.18"
                                        strokeWidth="0.7"
                                    />
                                </g>

                                {/* 3D Extruded Depth Slab Layers */}
                                {EXTRUSION_LAYERS.map((layer, lIdx) => (
                                    <g
                                        key={lIdx}
                                        transform={`translate(${layer.dx} ${layer.dy})`}
                                        aria-hidden="true"
                                    >
                                        {SOUTH_INDIA_STATES.map((st) => (
                                            <path
                                                key={`${st.key}-ext-${lIdx}`}
                                                d={mapData.paths[st.key]}
                                                fill={layer.fill}
                                                fillOpacity={layer.opacity}
                                                stroke="#0b0c0e"
                                                strokeWidth="0.6"
                                            />
                                        ))}
                                    </g>
                                ))}

                                {/* Interactive Top State Surfaces (non-active first, active last so lift sits on top) */}
                                {SOUTH_INDIA_STATES.map((st, idx) => {
                                    const isActive = idx === activeIdx;
                                    const isHovered = hoveredKey === st.key;
                                    if (isActive) return null;
                                    return (
                                        <path
                                            key={st.key}
                                            d={mapData.paths[st.key]}
                                            role="button"
                                            tabIndex={0}
                                            aria-label={`Select ${st.name}`}
                                            aria-pressed={false}
                                            onClick={() => handleSelect(idx)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    handleSelect(idx);
                                                }
                                            }}
                                            onMouseEnter={() => setHoveredKey(st.key)}
                                            onMouseLeave={() => setHoveredKey(null)}
                                            fill={isHovered ? 'url(#prvStateHoverGrad)' : 'url(#prvStateBaseGrad)'}
                                            stroke={isHovered ? 'rgba(232,117,36,0.75)' : 'rgba(255,255,255,0.28)'}
                                            strokeWidth={isHovered ? '1.35' : '0.9'}
                                            strokeLinejoin="round"
                                            className="cursor-pointer outline-none transition-all duration-300"
                                            style={{
                                                transform: isHovered ? 'translate(-1px, -2.5px)' : 'translate(0px, 0px)',
                                            }}
                                        />
                                    );
                                })}

                                {/* Active Elevated State with Subtle Orange Extrusion Wall */}
                                <g
                                    className="cursor-pointer transition-all duration-500"
                                    style={{ transform: 'translate(-2px, -6px)' }}
                                    onClick={() => handleSelect(activeIdx)}
                                >
                                    <path
                                        d={mapData.paths[activeState.key]}
                                        transform="translate(1 4.5)"
                                        fill="#7c3008"
                                        opacity="0.95"
                                    />
                                    <path
                                        d={mapData.paths[activeState.key]}
                                        fill="url(#prvStateActiveGrad)"
                                        stroke="#ffe0c2"
                                        strokeWidth="1.5"
                                        strokeLinejoin="round"
                                        filter="url(#prvOrangeGlow)"
                                    />
                                </g>

                                {/* Animated Regional Connection Lines */}
                                <g pointerEvents="none">
                                    {CORRIDOR_LINKS.map(([fromKey, toKey]) => {
                                        const [x1, y1] = markerByKey[fromKey];
                                        const [x2, y2] = markerByKey[toKey];
                                        const mx = (x1 + x2) / 2 + (y2 - y1) * 0.08;
                                        const my = (y1 + y2) / 2 - (x2 - x1) * 0.08;
                                        const connectsActive =
                                            fromKey === activeState.key || toKey === activeState.key;
                                        return (
                                            <path
                                                key={`${fromKey}-${toKey}`}
                                                d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                                                fill="none"
                                                stroke={connectsActive ? '#ffd5b0' : '#E87524'}
                                                strokeOpacity={connectsActive ? 0.92 : 0.34}
                                                strokeWidth={connectsActive ? 1.8 : 1}
                                                strokeDasharray={connectsActive ? '5 4' : '3 5'}
                                                strokeLinecap="round"
                                                className={connectsActive ? 'map-flow-line' : ''}
                                            />
                                        );
                                    })}

                                    {!reducedMotion && (
                                        <circle r="3.4" fill="#fff5eb" filter="url(#prvPinGlow)">
                                            <animateMotion dur="7s" repeatCount="indefinite" path={beamPath} />
                                        </circle>
                                    )}
                                </g>

                                {/* Glowing Location Markers & Clean State Labels */}
                                {SOUTH_INDIA_STATES.map((st, idx) => {
                                    const [cx, cy] = st.marker;
                                    const [lx, ly] = st.labelOffset;
                                    const isActive = idx === activeIdx;
                                    const liftY = isActive ? -6 : 0;
                                    const liftX = isActive ? -2 : 0;

                                    return (
                                        <g
                                            key={`pin-${st.key}`}
                                            transform={`translate(${cx + liftX} ${cy + liftY})`}
                                            className="cursor-pointer transition-transform duration-500"
                                            onClick={() => handleSelect(idx)}
                                            onMouseEnter={() => setHoveredKey(st.key)}
                                            onMouseLeave={() => setHoveredKey(null)}
                                        >
                                            {isActive && !reducedMotion && (
                                                <circle
                                                    r="11"
                                                    fill="none"
                                                    stroke="#ffd2a8"
                                                    strokeWidth="1.6"
                                                    className="map-beacon-ring"
                                                />
                                            )}
                                            <circle
                                                r={isActive ? 7 : 4.6}
                                                fill={isActive ? '#fff7f0' : '#E87524'}
                                                stroke={isActive ? '#E87524' : '#111317'}
                                                strokeWidth={isActive ? 2.4 : 1.6}
                                                filter="url(#prvPinGlow)"
                                            />
                                            {isActive && <circle r="2.2" fill="#E87524" />}

                                            <g transform={`translate(${lx} ${ly})`}>
                                                <rect
                                                    x="-24"
                                                    y="-10"
                                                    width="48"
                                                    height="18"
                                                    rx="9"
                                                    fill={isActive ? '#111317' : 'rgba(17,19,23,0.82)'}
                                                    stroke={isActive ? '#E87524' : 'rgba(255,255,255,0.22)'}
                                                    strokeWidth={isActive ? '1.1' : '0.7'}
                                                />
                                                <text
                                                    textAnchor="middle"
                                                    dominantBaseline="central"
                                                    y="-0.5"
                                                    fill={isActive ? '#ffb477' : '#e6e8ec'}
                                                    fontSize="8.5"
                                                    fontWeight="800"
                                                    letterSpacing="0.8"
                                                    style={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
                                                >
                                                    {st.num}·{st.key}
                                                </text>
                                            </g>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
