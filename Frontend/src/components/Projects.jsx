import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { projectCategories, projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import '../styles/projects.css';

export default function Projects({ darkMode, activeTab: controlledTab, setActiveTab: setControlledTab }) {
    const [internalTab, setInternalTab] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const activeTab = controlledTab ?? internalTab;
    const setActiveTab = setControlledTab ?? setInternalTab;

    // Susun kartu showcase dari galeri proyek yang sesuai filter agar membentuk kipas 5–7 kartu
    const deckCards = useMemo(() => {
        const filteredProjects = activeTab === 'all'
            ? projects
            : projects.filter((p) => p.category === activeTab);

        if (activeTab === 'all') {
            // Ambil maksimal 7 kartu representatif dari seluruh proyek (urut seimbang agar kartu tengah menonjol)
            const p1 = projects[0];
            const p2 = projects[1];
            const p3 = projects[2];
            const curated = [
                p2 && { project: p2, image: p2.gallery?.[1]?.url || p2.image, caption: p2.gallery?.[1]?.caption || p2.title },
                p3 && { project: p3, image: p3.gallery?.[1]?.url || p3.image, caption: p3.gallery?.[1]?.caption || p3.title },
                p1 && { project: p1, image: p1.gallery?.[1]?.url || p1.image, caption: p1.gallery?.[1]?.caption || p1.title },
                p1 && { project: p1, image: p1.image, caption: p1.title }, // Tengah default (idx 3)
                p2 && { project: p2, image: p2.image, caption: p2.title },
                p3 && { project: p3, image: p3.image, caption: p3.title },
                p1 && { project: p1, image: p1.gallery?.[2]?.url || p1.image, caption: p1.gallery?.[2]?.caption || p1.title },
            ].filter(Boolean);
            return curated.map((item, i) => ({ ...item, cardId: `all-${i}` }));
        }

        // Jika difilter per kategori, ambil semua foto galeri proyek pada kategori tersebut (maks 7)
        const cards = [];
        filteredProjects.forEach((project) => {
            const imgs = project.gallery?.length ? project.gallery : [{ url: project.image, caption: project.title }];
            imgs.forEach((g, idx) => {
                if (cards.length < 7) {
                    cards.push({
                        cardId: `${project.id}-${idx}`,
                        project,
                        image: g.url,
                        caption: g.caption || project.title,
                    });
                }
            });
        });
        return cards;
    }, [activeTab]);

    // Set kartu tengah sebagai fokus awal setiap kali kategori berubah
    useEffect(() => {
        setActiveIndex(Math.floor(deckCards.length / 2));
    }, [deckCards.length, activeTab]);

    const total = deckCards.length;
    const activeCard = deckCards[activeIndex] || deckCards[0];

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + total) % total);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % total);
    };

    // Hitung jarak sirkular terpendek (-3 .. +3) dari activeIndex
    const getCircularOffset = (index) => {
        let diff = index - activeIndex;
        const half = Math.floor(total / 2);
        if (diff > half) diff -= total;
        if (diff < -half) diff += total;
        return diff;
    };

    return (
        <section id="projects" className="py-20 sm:py-28 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Tengah Editorial (Sans + Serif seperti referensi) */}
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] ${
                        darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                        PROYEK UNGGULAN
                        <span
                            className={`block font-normal normal-case tracking-normal text-3xl sm:text-5xl mt-1 ${
                                darkMode ? 'text-slate-200' : 'text-slate-800'
                            }`}
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                            Karya Pilihan
                        </span>
                    </h2>
                    <p className={`mt-4 text-sm sm:text-base leading-relaxed ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                        Pilih kartu untuk memfokuskan karya, lalu klik kartu tengah untuk melihat rincian lengkap proyek.
                    </p>
                </div>

                {/* Filter Tab Kategori (Glossy Pill) */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                    {projectCategories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 ${
                                activeTab === cat.id
                                    ? 'bg-gradient-to-b from-red-500 to-red-700 text-white font-bold border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_16px_rgba(0,0,0,0.25)]'
                                    : darkMode
                                        ? 'bg-zinc-900/80 text-slate-300 hover:text-white border border-white/12'
                                        : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 shadow-sm'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* ── Fanned Arc Card Deck (seperti referensi) ── */}
                <div className="project-fan-stage relative mx-auto flex items-center justify-center select-none">
                    {deckCards.map((card, idx) => {
                        const d = getCircularOffset(idx);
                        const absD = Math.abs(d);
                        const isCenter = d === 0;
                        const isVisible = absD <= 3;

                        return (
                            <button
                                key={card.cardId}
                                type="button"
                                onClick={() => {
                                    if (isCenter) {
                                        setSelectedProject(card.project);
                                    } else {
                                        setActiveIndex(idx);
                                    }
                                }}
                                aria-label={card.project.title}
                                style={{
                                    '--fan-d': d,
                                    '--fan-abs': absD,
                                    zIndex: 30 - absD * 5,
                                    opacity: isVisible ? 1 - absD * 0.06 : 0,
                                    pointerEvents: isVisible ? 'auto' : 'none',
                                }}
                                className={`project-fan-card group text-left ${
                                    isCenter ? 'is-center' : ''
                                } ${
                                    darkMode
                                        ? 'border-white/20 bg-zinc-900'
                                        : 'border-white bg-white'
                                }`}
                            >
                                <img
                                    src={card.image}
                                    alt={card.caption}
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />

                                {/* Glossy top reflection */}
                                <div
                                    className="absolute inset-0 pointer-events-none"
                                    style={{
                                        background: 'linear-gradient(145deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.02) 35%, transparent 60%)',
                                    }}
                                />

                                {/* Bottom gradient overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
                                    isCenter
                                        ? 'from-slate-950/90 via-slate-950/25 to-transparent opacity-100'
                                        : 'from-slate-950/75 via-transparent to-transparent opacity-80 group-hover:opacity-95'
                                }`} />

                                {/* Badge kategori kecil di atas kartu tengah */}
                                {isCenter && (
                                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/55 backdrop-blur-md text-white border border-white/20">
                                            <Sparkles className="w-3 h-3 text-amber-400" />
                                            {card.project.categoryLabel}
                                        </span>
                                    </div>
                                )}

                                {/* Caption & CTA di bawah kartu tengah */}
                                <div className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
                                    isCenter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
                                }`}>
                                    <p className="text-white font-extrabold text-sm sm:text-base leading-snug line-clamp-2">
                                        {card.project.folderTitle || card.project.title}
                                    </p>
                                    {isCenter && (
                                        <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-amber-300">
                                            <span>Klik untuk Detail Proyek</span>
                                            <ArrowUpRight className="w-3.5 h-3.5" />
                                        </span>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Navigasi & Ringkasan Proyek Aktif di Bawah Kipas */}
                {activeCard && (
                    <div className="mt-6 flex flex-col items-center text-center gap-4">
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={handlePrev}
                                aria-label="Proyek sebelumnya"
                                className={`p-2.5 rounded-full border transition-all active:scale-95 ${
                                    darkMode
                                        ? 'bg-zinc-900/85 border-white/15 text-slate-200 hover:border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 shadow-sm'
                                }`}
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            <button
                                type="button"
                                onClick={() => setSelectedProject(activeCard.project)}
                                className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-b from-red-500 to-red-700 hover:from-red-500 hover:to-red-600 border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(0,0,0,0.35)] transition-all active:scale-95 inline-flex items-center gap-1.5"
                            >
                                <span>Lihat Detail: {activeCard.project.folderTitle}</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </button>

                            <button
                                type="button"
                                onClick={handleNext}
                                aria-label="Proyek berikutnya"
                                className={`p-2.5 rounded-full border transition-all active:scale-95 ${
                                    darkMode
                                        ? 'bg-zinc-900/85 border-white/15 text-slate-200 hover:border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 shadow-sm'
                                }`}
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>

                        <p className={`text-xs sm:text-sm max-w-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            {activeCard.caption}
                        </p>
                    </div>
                )}
            </div>

            {/* Modal Detail Proyek Lengkap */}
            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                darkMode={darkMode}
            />
        </section>
    );
}
