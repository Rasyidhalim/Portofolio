import React from 'react';

// ── Data Tech Stack ──────────────────────────────────────────────────────────

const allTools = [
    { name: 'Laravel',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
    { name: 'React',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Vue.js',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
    { name: 'PHP',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
    { name: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'Tailwind',   src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'FastAPI',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    { name: 'Python',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'Pandas',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
    { name: 'NumPy',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    { name: 'MySQL',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'Power BI',   src: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg' },
    { name: 'Tableau',    src: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Tableau_Logo.png' },
    { name: 'Excel',      src: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg' },
    { name: 'Git',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
];

export default function Skills({ darkMode }) {
    const doubled = [...allTools, ...allTools];

    return (
        <section id="skills" className="py-20 sm:py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Watermark Brush Script di Belakang Header (gaya editorial referensi) */}
                <div
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute -top-8 left-6 sm:left-24 -rotate-6 text-[5.5rem] sm:text-[9rem] lg:text-[11rem] leading-none font-bold -z-10 ${
                        darkMode ? 'text-amber-500/15' : 'text-amber-500/20'
                    }`}
                    style={{ fontFamily: "'Caveat', cursive" }}
                >
                    Tech Stack
                </div>

                {/* Header Row: Kiri Judul Stacked (Sans + Serif), Kanan Deskripsi Singkat */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-14 pt-6">
                    <div className="md:col-span-6">
                        <h2 className={`text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[0.95] ${
                            darkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                            TECH STACK
                            <span
                                className={`block font-normal tracking-tight text-3xl sm:text-5xl mt-1 ${
                                    darkMode ? 'text-slate-200' : 'text-slate-800'
                                }`}
                                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                            >
                                &amp; TOOLS
                            </span>
                        </h2>
                    </div>

                    <div className="md:col-span-6 md:pb-1">
                        <p className={`text-sm sm:text-base leading-relaxed max-w-md ${
                            darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}>
                            Rangkaian teknologi, kerangka kerja, dan perangkat analitik yang saya gunakan untuk membangun aplikasi web fullstack serta mengolah data menjadi wawasan bisnis.
                        </p>
                    </div>
                </div>

                {/* Strip Logo Minimalis Horizontal (sama seperti baris logo di referensi) */}
                <div className="relative overflow-hidden w-full py-4">
                    {/* Fade edges */}
                    <div
                        className="absolute left-0 top-0 h-full w-16 sm:w-24 z-10 pointer-events-none"
                        style={{ background: `linear-gradient(to right, ${darkMode ? '#0b0c10' : '#ffffff'}, transparent)` }}
                    />
                    <div
                        className="absolute right-0 top-0 h-full w-16 sm:w-24 z-10 pointer-events-none"
                        style={{ background: `linear-gradient(to left, ${darkMode ? '#0b0c10' : '#ffffff'}, transparent)` }}
                    />

                    <div className="flex items-center gap-10 sm:gap-14 w-max animate-marquee">
                        {doubled.map((tool, idx) => (
                            <div
                                key={idx}
                                className="group flex items-center gap-3 shrink-0 select-none cursor-default transition-all duration-300 opacity-80 hover:opacity-100 hover:scale-105"
                            >
                                <img
                                    src={tool.src}
                                    alt={tool.name}
                                    className="w-7 h-7 sm:w-8 sm:h-8 object-contain grayscale-[35%] group-hover:grayscale-0 transition-all duration-300"
                                    loading="lazy"
                                    onError={(e) => { e.target.style.display = 'none'; }}
                                />
                                <span className={`text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap transition-colors ${
                                    darkMode
                                        ? 'text-slate-300 group-hover:text-white'
                                        : 'text-slate-800 group-hover:text-slate-950'
                                }`}>
                                    {tool.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
