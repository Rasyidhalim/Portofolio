import React, { useState } from 'react';
import {
    User,
    Download,
    ArrowUpRight,
    FileText,
    Award,
    GraduationCap,
    Briefcase,
} from 'lucide-react';
import { personalInfo, aboutPersonas, cvDocuments } from '../data/portfolioData';

export default function About({ darkMode, onSelectProjectCategory, onOpenCv }) {
    const [activePersonaKey, setActivePersonaKey] = useState('dataAnalyst');

    const currentPersona = aboutPersonas[activePersonaKey] || aboutPersonas.dataAnalyst;
    const currentCv = cvDocuments[activePersonaKey] || cvDocuments.dataAnalyst;
    const isDataAnalyst = activePersonaKey === 'dataAnalyst';

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
    };

    return (
        <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
            {/* Subtle Editorial Contour Lines Background (tanpa neon) */}
            <svg
                className={`absolute inset-0 w-full h-full pointer-events-none -z-10 ${
                    darkMode ? 'opacity-[0.04]' : 'opacity-[0.06]'
                }`}
                viewBox="0 0 1200 700"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
            >
                <path
                    d="M-100 180 C 180 60, 320 340, 580 200 C 820 70, 960 320, 1300 140"
                    stroke="currentColor"
                    strokeWidth="1.2"
                />
                <path
                    d="M-80 440 C 200 320, 380 580, 660 410 C 900 270, 1080 510, 1320 360"
                    stroke="currentColor"
                    strokeWidth="1.2"
                />
                <ellipse cx="140" cy="480" rx="160" ry="110" stroke="currentColor" strokeWidth="1" />
                <ellipse cx="1040" cy="180" rx="190" ry="130" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Split Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* ── KIRI: Tipografi Editorial + 1 Paragraf + CTA ── */}
                    <div className="lg:col-span-6 space-y-6">
                        {/* Switcher Persona Compact (Glossy Pill) */}
                        <div className={`inline-flex p-1 rounded-2xl border backdrop-blur-md ${
                            darkMode
                                ? 'bg-zinc-900/80 border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                                : 'bg-white/95 border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_16px_rgba(15,23,42,0.05)]'
                        }`}>
                            <button
                                type="button"
                                onClick={() => setActivePersonaKey('dataAnalyst')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                    isDataAnalyst
                                        ? 'bg-gradient-to-b from-amber-500 to-amber-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_10px_rgba(0,0,0,0.2)]'
                                        : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                Analis Data
                            </button>
                            <button
                                type="button"
                                onClick={() => setActivePersonaKey('softwareDev')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                    !isDataAnalyst
                                        ? 'bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_10px_rgba(0,0,0,0.2)]'
                                        : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                Fullstack Web
                            </button>
                        </div>

                        {/* Eyebrow */}
                        <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
                            darkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                            <User className="w-3.5 h-3.5 text-red-500" />
                            <span>TENTANG SAYA &bull; {currentPersona.roleTitle}</span>
                        </div>

                        {/* Stacked Editorial Headline (Sans + Serif Contrast) */}
                        <div key={activePersonaKey} className="animate-in fade-in duration-300">
                            <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] ${
                                darkMode ? 'text-white' : 'text-slate-900'
                            }`}>
                                {isDataAnalyst ? (
                                    <>
                                        ANALIS DATA
                                        <span className="block font-normal normal-case tracking-normal text-4xl sm:text-5xl lg:text-[3.5rem] mt-1 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-600 bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                            Tersertifikasi BNSP
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        FULLSTACK WEB
                                        <span className="block font-normal normal-case tracking-normal text-4xl sm:text-5xl lg:text-[3.5rem] mt-1 bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                            Developer
                                        </span>
                                    </>
                                )}
                            </h2>

                            {/* 1 Paragraf Saja */}
                            <p className={`mt-6 text-sm sm:text-base leading-relaxed max-w-xl ${
                                darkMode ? 'text-slate-300' : 'text-slate-600'
                            }`}>
                                {currentPersona.bioLong}
                            </p>
                        </div>

                        {/* Tombol Aksi Glossy */}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                                onClick={() => {
                                    if (onSelectProjectCategory && currentPersona.actionCategory) {
                                        onSelectProjectCategory(currentPersona.actionCategory);
                                    }
                                    scrollToSection(currentPersona.actionLink);
                                }}
                                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white border border-white/25 transition-all active:scale-95 ${
                                    isDataAnalyst
                                        ? 'bg-gradient-to-b from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(0,0,0,0.35)]'
                                        : 'bg-gradient-to-b from-red-500 to-red-700 hover:from-red-500 hover:to-red-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(0,0,0,0.35)]'
                                }`}
                            >
                                <span>{currentPersona.actionText}</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </button>

                            <a
                                href={currentCv.pdfUrl}
                                download={currentCv.downloadName}
                                className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all active:scale-95 ${
                                    darkMode
                                        ? 'bg-zinc-900/80 border-white/15 text-slate-200 hover:border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                                        : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(15,23,42,0.05)]'
                                }`}
                            >
                                <Download className="w-4 h-4 text-red-500" />
                                <span>Unduh CV</span>
                            </a>

                            {onOpenCv && (
                                <button
                                    onClick={() => onOpenCv(currentCv.id)}
                                    className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all active:scale-95 ${
                                        darkMode
                                            ? 'bg-zinc-900/80 border-white/15 text-slate-200 hover:border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                                            : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(15,23,42,0.05)]'
                                    }`}
                                >
                                    <FileText className="w-4 h-4 text-amber-500" />
                                    <span>Pratinjau CV</span>
                                </button>
                            )}
                        </div>

                        {/* Info Ringkas di Bawah */}
                        <div className="pt-4 flex flex-wrap items-center gap-3">
                            <div className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border ${
                                darkMode
                                    ? 'bg-zinc-900/70 border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                                    : 'bg-white/95 border-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(15,23,42,0.04)]'
                            }`}>
                                <GraduationCap className="w-4 h-4 text-red-500 shrink-0" />
                                <span className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    S1 Teknik Informatika UNIKOM &bull; IPK 3.36
                                </span>
                            </div>
                            <div className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border ${
                                darkMode
                                    ? 'bg-zinc-900/70 border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                                    : 'bg-white/95 border-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(15,23,42,0.04)]'
                            }`}>
                                <Briefcase className="w-4 h-4 text-amber-500 shrink-0" />
                                <span className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                    PT. Pindad &amp; Tugas Akhir Fullstack
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* ── KANAN: Foto Profil Editorial + Kartu Aksen Glossy ── */}
                    <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-md">
                            {/* Bingkai Foto Utama */}
                            <div
                                className={`relative aspect-[4/5] w-full rounded-3xl overflow-hidden border p-2.5 backdrop-blur-md transition-all duration-300 ${
                                    darkMode
                                        ? 'bg-zinc-900/80 border-white/20 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.28)]'
                                        : 'bg-white/95 border-white shadow-[0_24px_48px_-12px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,1)]'
                                }`}
                            >
                                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-950">
                                    <img
                                        src={personalInfo.avatar}
                                        alt={personalInfo.name}
                                        className="w-full h-full object-cover object-top"
                                    />
                                    {/* Glossy diagonal sheen */}
                                    <div
                                        className="absolute inset-0 pointer-events-none"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.02) 38%, transparent 60%)',
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="text-white font-extrabold text-lg leading-tight">
                                            {personalInfo.name}
                                        </div>
                                        <div className="text-xs text-slate-300 font-medium mt-0.5">
                                            Bandung, Indonesia &bull; S.Kom
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Kartu Aksen Glossy Kanan Atas */}
                            <div
                                className="hidden sm:flex flex-col justify-center absolute -top-4 -right-4 sm:-right-6 px-5 py-3.5 rounded-2xl border border-white/35 text-slate-950 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.65)]"
                                style={{
                                    background: 'linear-gradient(135deg, #f3dc8f 0%, #d4af37 50%, #b8860b 100%)',
                                }}
                            >
                                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-amber-950/80">
                                    <Award className="w-3.5 h-3.5" />
                                    <span>SERTIFIKASI RESMI</span>
                                </div>
                                <div className="text-base font-bold italic leading-tight mt-0.5 text-slate-950" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                    BNSP Kompeten
                                </div>
                            </div>

                            {/* Badge Aksen Kanan Bawah */}
                            <div
                                className={`hidden sm:flex items-center gap-2.5 absolute -bottom-4 right-6 px-4 py-2.5 rounded-2xl border backdrop-blur-md ${
                                    darkMode
                                        ? 'bg-zinc-900/90 border-white/20 text-white shadow-[0_14px_28px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.22)]'
                                        : 'bg-white/95 border-slate-200 text-slate-900 shadow-[0_14px_28px_-6px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,1)]'
                                }`}
                            >
                                <span className="text-xs font-black tracking-wider bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">
                                    DATA &amp; FULLSTACK
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
