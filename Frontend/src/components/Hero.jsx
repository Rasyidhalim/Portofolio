import React, { useState, useEffect } from 'react';
import { Download, ArrowRight, Award, GraduationCap, Mail, FileText } from 'lucide-react';
import { LinkedinIcon } from './SocialIcons';
import { personalInfo, stats, cvDocuments } from '../data/portfolioData';
import { use3dTilt } from '../utils/use3dTilt';
import { useLanyard } from '../utils/useLanyard';

const roles = [
    "Analis Data & Visualisasi Bisnis",
    "Fullstack Web Developer",
    "Pengembang Web Laravel & Vue.js",
    "Analis Data Tersertifikasi BNSP"
];

export default function Hero({ darkMode, onOpenCv }) {
    // 3D Tilt Hook terpisah di src/utils/use3dTilt.js
    const { ref: photoRef, style: tiltStyle, glareStyle, handleMouseMove, handleMouseLeave } = use3dTilt(14);

    // Lanyard 3D draggable
    const { ropeState, isDragging, onPointerDown, ropePath, ROPE_HEIGHT } = useLanyard();

    // Typewriter effect state
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        const typingSpeed = isDeleting ? 35 : 75;

        const timer = setTimeout(() => {
            if (!isDeleting) {
                const nextText = currentRole.slice(0, displayText.length + 1);
                setDisplayText(nextText);
                if (nextText === currentRole) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                const nextText = currentRole.slice(0, displayText.length - 1);
                setDisplayText(nextText);
                if (nextText === '') {
                    setIsDeleting(false);
                    setRoleIndex((prev) => (prev + 1) % roles.length);
                }
            }
        }, typingSpeed);

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, roleIndex]);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="hero-section">
            {/* Efek Glossy Studio Subtle (tanpa neon blur) */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] pointer-events-none -z-10 ${
                darkMode
                    ? 'bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_70%)]'
                    : 'bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.85),transparent_70%)]'
            }`} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col items-center text-center">
                    {/* Badge Status Ketersediaan */}
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 backdrop-blur-md transition-all ${
                        darkMode
                            ? 'bg-zinc-900/80 border border-white/15 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_6px_16px_rgba(0,0,0,0.3)]'
                            : 'bg-white/95 border border-slate-200/90 text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_6px_16px_rgba(15,23,42,0.06)]'
                    }`}>
                        <span className="relative flex h-2 w-2">
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                        </span>
                        <span>{personalInfo.status}</span>
                    </div>

                    {/* Foto 3D di Posisi Tengah */}
                    <div className="hero-photo-wrapper">
                        {/* Badge Melayang Kiri: UNIKOM */}
                        <div className={`hero-floating-badge hero-badge-left ${darkMode ? 'bg-zinc-900/90 text-slate-100 border-red-500/30' : 'bg-white/95 text-slate-800 border-red-200'}`}>
                            <div className="w-8 h-8 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center">
                                <GraduationCap className="w-4 h-4" />
                            </div>
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-bold text-red-600 dark:text-red-400">UNIKOM</div>
                                <div className="text-xs font-extrabold">IPK 3.36 (S.Kom)</div>
                            </div>
                        </div>

                        {/* Badge Melayang Kanan: BNSP (Putih Gold) */}
                        <div className={`hero-floating-badge hero-badge-right ${darkMode ? 'bg-zinc-900/90 text-slate-100 border-amber-500/40' : 'bg-white/95 text-slate-800 border-amber-200'}`}>
                            <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                                <Award className="w-4 h-4" />
                            </div>
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">BNSP</div>
                                <div className="text-xs font-extrabold">Analis Data Tersertifikasi</div>
                            </div>
                        </div>

                        {/* ── LANYARD 3D ─────────────────────────────────────────── */}
                        {/* Area lanyard: SVG tali + klip di atas, bisa ditarik */}
                        <div
                            className="hero-lanyard-container"
                            style={{ height: `${ROPE_HEIGHT + 24}px` }}
                        >
                            {/* Paku/anchor di dinding atas */}
                            <div className="hero-lanyard-anchor">
                                <div className="hero-lanyard-nail" />
                            </div>

                            {/* SVG Tali */}
                            <svg
                                className="hero-lanyard-svg"
                                viewBox={`-120 0 240 ${ROPE_HEIGHT + 10}`}
                                style={{ overflow: 'visible' }}
                            >
                                <defs>
                                    <filter id="rope-shadow" x="-20%" y="-20%" width="140%" height="140%">
                                        <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="rgba(0,0,0,0.35)" />
                                    </filter>
                                    {/* Gradient warna tali: warna merah-putih-emas */}
                                    <linearGradient id="rope-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%"   stopColor="#c8a97e" />
                                        <stop offset="40%"  stopColor="#e8c990" />
                                        <stop offset="100%" stopColor="#b8860b" />
                                    </linearGradient>
                                    {/* Gradient merah untuk aksen stripe */}
                                    <linearGradient id="rope-stripe" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%"   stopColor="#ef4444" stopOpacity="0.5" />
                                        <stop offset="50%"  stopColor="#ffffff" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.5" />
                                    </linearGradient>
                                </defs>

                                {/* Shadow tali (sedikit offset) */}
                                <path
                                    d={ropePath}
                                    stroke="rgba(0,0,0,0.25)"
                                    strokeWidth="5"
                                    fill="none"
                                    strokeLinecap="round"
                                    transform="translate(1.5, 2)"
                                />
                                {/* Tali utama — warna emas */}
                                <path
                                    d={ropePath}
                                    stroke="url(#rope-grad)"
                                    strokeWidth="4"
                                    fill="none"
                                    strokeLinecap="round"
                                    filter="url(#rope-shadow)"
                                />
                                {/* Stripe aksen merah-putih di atas tali */}
                                <path
                                    d={ropePath}
                                    stroke="url(#rope-stripe)"
                                    strokeWidth="1.8"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray="6 8"
                                />
                            </svg>

                            {/* Klip metal di ujung bawah tali (draggable) */}
                            <div
                                className={`hero-lanyard-clip ${isDragging ? 'dragging' : ''}`}
                                style={{
                                    transform: `translate(calc(-50% + ${ropeState.x * 0.6}px), ${ropeState.y * 0.3}px)`,
                                }}
                                onPointerDown={onPointerDown}
                                title="Tarik tali!"
                            >
                                <div className="hero-lanyard-clip-inner" />
                            </div>
                        </div>

                        {/* Area Foto 3D + Marquee Tepat di Tengah Belakang Foto */}
                        <div className="relative flex items-center justify-center w-full">
                            {/* Latar Belakang Teks Nama Bergerak (Kinetic Marquee) */}
                            <div className="hero-marquee-bg">
                                <div className="hero-marquee-track hero-marquee-track-1">
                                    <span className="mx-4">{personalInfo.name} &bull; ANALIS DATA &bull; FULLSTACK WEB DEVELOPER &bull;</span>
                                    <span className="mx-4">{personalInfo.name} &bull; ANALIS DATA &bull; FULLSTACK WEB DEVELOPER &bull;</span>
                                </div>
                                <div className="hero-marquee-track hero-marquee-track-2">
                                    <span className="mx-4">UNIKOM BANDUNG &bull; FULLSTACK &bull; SERTIFIKASI BNSP &bull;</span>
                                    <span className="mx-4">UNIKOM BANDUNG &bull; FULLSTACK &bull; SERTIFIKASI BNSP &bull;</span>
                                </div>
                            </div>

                            {/* Kartu Foto 3D — bergerak mengikuti tarikan lanyard */}
                            <div
                                ref={photoRef}
                                onMouseMove={handleMouseMove}
                                onMouseLeave={handleMouseLeave}
                                style={{
                                    perspective: '1000px',
                                    transform: `translate(${ropeState.x * 0.45}px, ${ropeState.y * 0.35}px)`,
                                    transition: isDragging ? 'none' : 'transform 0.05s ease-out',
                                }}
                                className="relative z-10 group cursor-pointer"
                            >
                            <div className="hero-outer-glow"></div>

                            <div
                                style={{
                                    ...tiltStyle,
                                    // Inclino la carta nella direzione della trazione
                                    '--extra-rotate-x': `${-ropeState.y * 0.15}deg`,
                                    '--extra-rotate-y': `${ropeState.x * 0.18}deg`,
                                }}
                                className={`hero-photo-card ${darkMode ? 'bg-zinc-900/85' : 'bg-white/95'}`}
                            >
                                <div className="hero-photo-img-box">
                                    <img
                                        src={personalInfo.avatar}
                                        alt={personalInfo.name}
                                        className="hero-photo-img"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent"></div>
                                    <div style={glareStyle} className="absolute inset-0 pointer-events-none"></div>

                                    <div className="absolute bottom-3 left-3 right-3 text-left">
                                        <div className="text-white font-extrabold text-base leading-tight tracking-wide">
                                            {personalInfo.name}
                                        </div>
                                        <div className="text-[11px] text-red-300 font-mono flex items-center gap-1.5 mt-0.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                                            <span>Teknik Informatika &bull; UNIKOM</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </div>
                    </div>

                    {/* Teks Judul & Profil */}
                    <div className="max-w-3xl mx-auto">
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-4">
                            <span className={darkMode ? 'text-white' : 'bg-gradient-to-r from-slate-900 via-red-950 to-slate-900 bg-clip-text text-transparent'}>
                                {personalInfo.name}
                            </span>
                        </h1>

                        {/* Dynamic Typewriter Role */}
                        <div className={`inline-flex items-center gap-1.5 px-4 sm:px-6 py-2 rounded-2xl border font-mono font-bold text-base sm:text-2xl mb-6 backdrop-blur-md transition-all ${
                            darkMode
                                ? 'bg-zinc-900/80 border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.35)]'
                                : 'bg-white/95 border-slate-200/90 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_8px_24px_rgba(15,23,42,0.06)]'
                        }`}>
                            <span className={darkMode ? 'text-red-400 select-none' : 'text-red-600 select-none'}>&lt;</span>
                            <span className={darkMode ? 'text-slate-100' : 'text-red-700 font-extrabold'}>
                                {displayText || '\u00A0'}
                            </span>
                            <span className={`inline-block w-2 sm:w-2.5 h-4 sm:h-5 ml-0.5 rounded-sm ${
                                darkMode ? 'bg-red-400' : 'bg-red-600'
                            }`} />
                            <span className={darkMode ? 'text-red-400 select-none' : 'text-red-600 select-none'}>/&gt;</span>
                        </div>

                        <p className={`text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                            {personalInfo.bioShort}
                        </p>

                        {/* Tombol Aksi & Unduh CV (Glossy) */}
                        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
                            <a
                                href={cvDocuments.dataAnalyst.pdfUrl}
                                download={cvDocuments.dataAnalyst.downloadName}
                                className="px-5 py-3.5 rounded-xl font-bold text-white bg-gradient-to-b from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-600 border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(0,0,0,0.35)] transition-all flex items-center gap-2 active:scale-95 text-sm"
                            >
                                <Download className="w-4 h-4" />
                                <span>Unduh CV Analis Data (PDF)</span>
                            </a>

                            <a
                                href={cvDocuments.webDev.pdfUrl}
                                download={cvDocuments.webDev.downloadName}
                                className="px-5 py-3.5 rounded-xl font-bold text-white bg-gradient-to-b from-red-500 to-red-700 hover:from-red-500 hover:to-red-600 border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(0,0,0,0.35)] transition-all flex items-center gap-2 active:scale-95 text-sm"
                            >
                                <Download className="w-4 h-4" />
                                <span>Unduh CV Web Dev (PDF)</span>
                            </a>

                            <button
                                onClick={() => onOpenCv('dataAnalyst')}
                                className={`px-5 py-3.5 rounded-xl font-bold border transition-all active:scale-95 flex items-center gap-2 text-sm ${
                                    darkMode ? 'border-zinc-700 bg-zinc-900/60 text-slate-200 hover:border-red-500/40' : 'border-slate-200 bg-white/90 text-slate-800 hover:border-red-300 hover:text-red-600 shadow-sm'
                                }`}
                            >
                                <FileText className="w-4 h-4" />
                                <span>Pratinjau CV</span>
                            </button>

                            <button
                                onClick={() => scrollToSection('projects')}
                                className={`px-5 py-3.5 rounded-xl font-bold border transition-all active:scale-95 flex items-center gap-2 text-sm ${
                                    darkMode
                                        ? 'text-red-400 border-red-500/30 hover:bg-red-500/10'
                                        : 'text-red-600 border-red-300/80 bg-red-50/70 hover:bg-red-100 shadow-sm'
                                }`}
                            >
                                <span>Lihat Proyek</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Tautan Kontak */}
                        <div className="flex items-center justify-center gap-3">
                            <span className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                Terhubung:
                            </span>
                            <a
                                href={personalInfo.socialLinks.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className={`p-2.5 rounded-xl border transition-all hover:scale-105 ${
                                    darkMode ? 'border-zinc-800 bg-zinc-900/80 text-slate-300 hover:border-red-500/40' : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-red-300'
                                }`}
                                title="LinkedIn"
                            >
                                <LinkedinIcon className="w-4 h-4" />
                            </a>
                            <a
                                href={`mailto:${personalInfo.email}`}
                                className={`p-2.5 rounded-xl border transition-all hover:scale-105 ${
                                    darkMode ? 'border-zinc-800 bg-zinc-900/80 text-slate-300 hover:border-red-500/40' : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-red-300'
                                }`}
                                title="Kirim Email"
                            >
                                <Mail className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Grid Statistik Bawah */}
                <div className={`mt-16 pt-10 border-t grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 ${
                    darkMode ? 'border-zinc-800/60' : 'border-slate-200/80'
                }`}>
                    {stats.map((item, index) => (
                        <div
                            key={index}
                            className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 text-center ${
                                darkMode
                                    ? 'bg-zinc-900/50 border-zinc-800 hover:border-red-500/40'
                                    : 'bg-white/85 backdrop-blur-md border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(220,38,38,0.06)] hover:shadow-[0_12px_28px_-6px_rgba(220,38,38,0.15)] hover:border-red-300'
                            }`}
                        >
                            <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 bg-clip-text text-transparent mb-1 font-mono">
                                {item.value}
                            </div>
                            <div className={`text-xs sm:text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                                {item.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
