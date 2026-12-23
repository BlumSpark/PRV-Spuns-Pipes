import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PRODUCTS, SITE_CONFIG } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

const INITIAL_FORM = {
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    product: PRODUCTS[0].name,
    location: '',
    message: '',
};

export function ContactSection() {
    const [form, setForm] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const next = {};
        if (!form.fullName.trim()) next.fullName = 'Full name is required.';
        if (!form.phone.trim() || form.phone.trim().length < 7) next.phone = 'Enter a valid phone number.';
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            next.email = 'Enter a valid email address.';
        }
        if (!form.location.trim()) next.location = 'Project location is required.';
        if (!form.message.trim()) next.message = 'Please share your project or pipe requirement.';
        return next;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length === 0) {
            setSubmitted(true);
        }
    };

    return (
        <section id="contact" className="relative overflow-hidden bg-[#202020] py-24 text-white sm:py-32">
            {/* Subtle dark industrial concrete texture backdrop */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage: `url(${assetUrl('assets/textures/concrete_diff.jpg')})`,
                    backgroundSize: '420px 420px',
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Left: Headline & Contact Information Cards */}
                    <div className="lg:col-span-5">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/40 bg-[#E87524]/15 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            Project Enquiry
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-5xl">
                            LET&apos;S BUILD SOMETHING THAT LASTS.
                        </h2>
                        <p className="mt-5 text-base leading-relaxed text-[#d0d0d0]">
                            Looking for reliable RCC pipe and precast concrete solutions for your next infrastructure
                            project? Connect with PRV Spun Pipe.
                        </p>

                        <div className="mt-8 grid grid-cols-1 gap-4">
                            {/* Service Region & Plant Office */}
                            <div className="group relative flex min-h-[108px] items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#16171a] to-[#101113] p-5 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E87524]/55 hover:shadow-[0_14px_34px_-12px_rgba(232,117,36,0.28)] sm:p-6">
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E87524]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E87524]/30 bg-[#E87524]/12 text-[#E87524] transition-all duration-300 group-hover:bg-[#E87524] group-hover:text-white">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E87524]">
                                        Service Region &amp; Plant Office
                                    </div>
                                    <div className="mt-1.5 text-sm font-semibold leading-snug text-white sm:text-[15px]">
                                        {SITE_CONFIG.contact.regionLabel}
                                    </div>
                                </div>
                            </div>

                            {/* Phone */}
                            <a
                                href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                                className="group relative flex min-h-[108px] items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#16171a] to-[#101113] p-5 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E87524]/55 hover:shadow-[0_14px_34px_-12px_rgba(232,117,36,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87524] sm:p-6"
                            >
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E87524]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E87524]/30 bg-[#E87524]/12 text-[#E87524] transition-all duration-300 group-hover:bg-[#E87524] group-hover:text-white">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E87524]">
                                        Phone
                                    </div>
                                    <div className="mt-1.5 font-display text-lg font-bold tracking-wide text-white transition-colors group-hover:text-[#ff9c52] sm:text-xl">
                                        {SITE_CONFIG.contact.phone}
                                    </div>
                                </div>
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E87524]" />
                            </a>

                            {/* Email */}
                            <a
                                href={`mailto:${SITE_CONFIG.contact.email}`}
                                className="group relative flex min-h-[108px] items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#16171a] to-[#101113] p-5 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E87524]/55 hover:shadow-[0_14px_34px_-12px_rgba(232,117,36,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87524] sm:p-6"
                            >
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E87524]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E87524]/30 bg-[#E87524]/12 text-[#E87524] transition-all duration-300 group-hover:bg-[#E87524] group-hover:text-white">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E87524]">
                                        Email
                                    </div>
                                    <div className="mt-1.5 break-all font-display text-base font-bold text-white transition-colors group-hover:text-[#ff9c52] sm:text-lg">
                                        {SITE_CONFIG.contact.email}
                                    </div>
                                </div>
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E87524]" />
                            </a>
                        </div>
                    </div>

                    {/* Right: Validated Enquiry Form */}
                    <div className="lg:col-span-7">
                        <div className="rounded-3xl border border-white/10 bg-[#F5F5F2] p-7 text-[#111111] shadow-2xl sm:p-10">
                            {submitted ? (
                                <div className="flex flex-col items-center py-12 text-center">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E87524]/15 text-[#E87524]">
                                        <CheckCircle2 className="h-9 w-9" />
                                    </div>
                                    <h3 className="mt-5 font-display text-2xl font-extrabold text-[#111111]">
                                        Enquiry Ready for Submission
                                    </h3>
                                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4b4b4b]">
                                        Thank you, <span className="font-bold text-[#111111]">{form.fullName}</span>.
                                        Your enquiry for <span className="font-bold text-[#E87524]">{form.product}</span>{' '}
                                        at <span className="font-bold text-[#111111]">{form.location}</span> has been
                                        validated and is ready to connect to your configured PRV Spun Pipe backend
                                        endpoint.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubmitted(false);
                                            setForm(INITIAL_FORM);
                                        }}
                                        className="mt-7 rounded-full bg-[#111111] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#E87524]"
                                    >
                                        Submit Another Enquiry
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={form.fullName}
                                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                                            placeholder="Your full name"
                                            className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#E87524]"
                                        />
                                        {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]">
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            value={form.companyName}
                                            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                                            placeholder="Organisation or contractor name"
                                            className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#E87524]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="name@company.com"
                                            className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#E87524]"
                                        />
                                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            placeholder="Contact number"
                                            className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#E87524]"
                                        />
                                        {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]">
                                            Product Interested In
                                        </label>
                                        <select
                                            value={form.product}
                                            onChange={(e) => setForm({ ...form, product: e.target.value })}
                                            className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#E87524]"
                                        >
                                            {PRODUCTS.map((p) => (
                                                <option key={p.id} value={p.name}>
                                                    {p.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]">
                                            Project Location *
                                        </label>
                                        <input
                                            type="text"
                                            value={form.location}
                                            onChange={(e) => setForm({ ...form, location: e.target.value })}
                                            placeholder="District / State (TN, AP, KL, KA)"
                                            className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#E87524]"
                                        />
                                        {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#111111]">
                                            Message *
                                        </label>
                                        <textarea
                                            rows={4}
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            placeholder="Share your pipe requirements or infrastructure project details..."
                                            className="w-full rounded-xl border border-[#111111]/15 bg-white px-4 py-3 text-sm text-[#111111] outline-none transition focus:border-[#E87524]"
                                        />
                                        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <button
                                            type="submit"
                                            data-magnetic="true"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E87524] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f08336] sm:w-auto"
                                        >
                                            <Send className="h-4 w-4" />
                                            <span>SUBMIT ENQUIRY</span>
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
