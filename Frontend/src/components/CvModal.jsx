import React, { useState, useEffect } from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Globe, FileText, BarChart3, Code2, GraduationCap } from 'lucide-react';
import { personalInfo, cvDocuments, education, personalSkillsAndTools } from '../data/portfolioData';

export default function CvModal({ isOpen, onClose, darkMode, initialTab = 'dataAnalyst' }) {
    const [activeTab, setActiveTab] = useState(initialTab);

    useEffect(() => {
        if (isOpen && initialTab) {
            setActiveTab(initialTab);
        }
    }, [isOpen, initialTab]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const currentCv = cvDocuments[activeTab] || cvDocuments.dataAnalyst;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0">
            {/* Latar Gelap */}
            <div
                className="fixed inset-0 bg-black/85 backdrop-blur-sm print:hidden"
                onClick={onClose}
            ></div>

            {/* Kontainer CV */}
            <div
                className={`relative w-full max-w-4xl rounded-3xl border overflow-hidden shadow-2xl z-10 my-8 print:my-0 print:border-none print:shadow-none print:rounded-none ${
                    darkMode
                        ? 'bg-[#0f1015] border-zinc-700/80 text-slate-100'
                        : 'bg-white border-slate-200 text-slate-900'
                }`}
            >
                {/* Bilah Atas Modal */}
                <div className={`p-4 sm:px-6 border-b flex flex-wrap items-center justify-between gap-3 print:hidden ${
                    darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-50 border-slate-200'
                }`}>
                    <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-red-500 shrink-0" />
                        <span className="font-bold text-sm">Curriculum Vitae &mdash; {personalInfo.name}</span>
                    </div>

                    {/* Pemilih Jenis CV (Analis Data / Pengembangan Web) */}
                    <div className={`inline-flex p-1 rounded-xl border ${
                        darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-200 shadow-sm'
                    }`}>
                        <button
                            type="button"
                            onClick={() => setActiveTab('dataAnalyst')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                activeTab === 'dataAnalyst'
                                    ? 'bg-amber-500 text-white shadow-sm'
                                    : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            <BarChart3 className="w-3.5 h-3.5" />
                            <span>CV Analis Data</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('webDev')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                activeTab === 'webDev'
                                    ? 'bg-red-600 text-white shadow-sm'
                                    : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            <Code2 className="w-3.5 h-3.5" />
                            <span>CV Pengembangan Web</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Tombol Unduh PDF Asli sesuai Tab Aktif */}
                        <a
                            href={currentCv.pdfUrl}
                            download={currentCv.downloadName}
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-700 hover:bg-rose-600 text-white flex items-center gap-1.5 transition-colors shadow-sm"
                            title={`Unduh ${currentCv.label} (PDF)`}
                        >
                            <Download className="w-3.5 h-3.5" />
                            <span>Unduh PDF ({currentCv.shortLabel})</span>
                        </a>

                        <button
                            onClick={handlePrint}
                            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 transition-colors shadow-sm"
                            title="Cetak atau Simpan sebagai PDF"
                        >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Cetak</span>
                        </button>

                        <button
                            onClick={onClose}
                            className={`p-1.5 rounded-lg border ${
                                darkMode ? 'border-zinc-700 text-slate-400 hover:text-white' : 'border-slate-300 text-slate-600 hover:text-slate-900'
                            }`}
                            aria-label="Tutup pratinjau CV"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Area Dokumen CV */}
                <div className="p-6 sm:p-10 max-h-[78vh] overflow-y-auto print:max-h-none print:overflow-visible print:p-8 space-y-7">
                    {/* Header: Foto, Nama, Posisi Target & Kontak */}
                    <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b ${
                        darkMode ? 'border-zinc-800' : 'border-slate-200'
                    } print:border-slate-300`}>
                        <div className="flex items-center gap-5">
                            <img
                                src={personalInfo.avatar}
                                alt={personalInfo.name}
                                className="w-20 h-24 object-cover object-top rounded-xl border-2 border-red-500/50 shadow-md"
                            />
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-1 text-red-600 dark:text-red-400 print:text-red-700">
                                    {personalInfo.name}
                                </h1>
                                <h2 className={`text-base sm:text-lg font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'} print:text-slate-800`}>
                                    {currentCv.roleTitle}
                                </h2>
                                <p className="text-xs text-red-600 dark:text-red-400 font-mono mt-0.5">
                                    S1 Teknik Informatika UNIKOM &bull; IPK 3.36 / 4.00
                                </p>
                            </div>
                        </div>

                        <div className={`space-y-1.5 text-xs ${darkMode ? 'text-slate-300' : 'text-slate-700'} print:text-slate-700 shrink-0`}>
                            <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-red-500" />
                                <span>{personalInfo.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                                <a
                                    href={`https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:underline text-[#16a34a] dark:text-[#25D366] font-medium"
                                >
                                    {personalInfo.phone} (WhatsApp)
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-3.5 h-3.5 text-red-500" />
                                <span>{personalInfo.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe className="w-3.5 h-3.5 text-amber-500" />
                                <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                                    LinkedIn: Rasyid Halim Firdaus
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Bagian 1: Ringkasan Profil */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-2 border-b border-red-500/30 pb-1 inline-block">
                            Ringkasan Profil
                        </h3>
                        <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'} print:text-slate-700`}>
                            {currentCv.summary}
                        </p>
                    </div>

                    {/* Bagian 2: Pengalaman Kerja dan Proyek */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-4 border-b border-red-500/30 pb-1 inline-block">
                            Pengalaman Kerja &amp; Proyek
                        </h3>
                        <div className="space-y-5">
                            {currentCv.experiences.map((exp, idx) => (
                                <div key={idx} className="relative pl-5 border-l-2 border-red-500/40">
                                    <div className="flex flex-wrap items-center justify-between gap-1">
                                        <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'} print:text-slate-900`}>
                                            {exp.company} &mdash; <span className="text-red-600 dark:text-red-400 font-semibold">{exp.role}</span>
                                        </h4>
                                        <span className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'} print:text-slate-600`}>
                                            {exp.period}
                                        </span>
                                    </div>
                                    <ul className="space-y-1 mt-2">
                                        {exp.points.map((pt, i) => (
                                            <li key={i} className={`text-[11px] sm:text-xs flex items-start gap-1.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'} print:text-slate-700`}>
                                                <span className="text-red-500 font-bold">&bull;</span>
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bagian 3: Pendidikan */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-4 border-b border-red-500/30 pb-1 inline-block">
                            Pendidikan
                        </h3>
                        <div className="space-y-4">
                            {education.map((edu, idx) => (
                                <div key={idx} className={`p-4 rounded-2xl border ${
                                    darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
                                } print:bg-white print:border-slate-200`}>
                                    <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                                        <div className="flex items-center gap-2">
                                            <GraduationCap className="w-4 h-4 text-red-500 shrink-0" />
                                            <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                                                {edu.institution}
                                            </h4>
                                        </div>
                                        <span className={`text-xs font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                            {edu.period}
                                        </span>
                                    </div>
                                    <div className="text-xs font-semibold text-red-600 dark:text-red-400 mb-2">
                                        {edu.degree}
                                    </div>
                                    <ul className="space-y-1">
                                        {edu.highlights.map((h, i) => (
                                            <li key={i} className={`text-[11px] sm:text-xs flex items-start gap-1.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                                                <span className="text-red-500 font-bold">&bull;</span>
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bagian 4: Pelatihan & Sertifikasi */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-3 border-b border-red-500/30 pb-1 inline-block">
                            Pelatihan &amp; Sertifikasi
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {currentCv.certifications.map((cert, idx) => (
                                <div
                                    key={idx}
                                    className={`p-3.5 rounded-xl border text-xs ${
                                        darkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-slate-50 border-slate-200'
                                    } print:bg-white`}
                                >
                                    <div className="font-bold text-red-600 dark:text-red-400 mb-0.5">{cert.title}</div>
                                    <div className={`text-[11px] font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{cert.issuer}</div>
                                    <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono mt-1 mb-2">{cert.period}</div>
                                    <ul className="space-y-1">
                                        {cert.points.map((p, i) => (
                                            <li key={i} className={`text-[11px] flex items-start gap-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                                                <span className="text-red-500">&bull;</span>
                                                <span>{p}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bagian 5: Kemampuan Teknis & Personal */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className={`p-4 rounded-2xl border ${
                            darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
                        }`}>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-3">
                                Kemampuan Teknis
                            </h3>
                            <div className="space-y-2">
                                {currentCv.technicalSkills.map((item, idx) => (
                                    <div key={idx} className="text-xs">
                                        <span className={`font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{item.category}: </span>
                                        <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={`p-4 rounded-2xl border ${
                            darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
                        }`}>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-3">
                                Kemampuan Personal &amp; Perangkat Lunak
                            </h3>
                            <div className="space-y-2 text-xs">
                                <div>
                                    <span className={`font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Perangkat Lunak &amp; Alat: </span>
                                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{personalSkillsAndTools.softwareTools}</span>
                                </div>
                                <div>
                                    <span className={`font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Kemampuan Personal: </span>
                                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{personalSkillsAndTools.softSkills}</span>
                                </div>
                                <div>
                                    <span className={`font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Bahasa: </span>
                                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{personalSkillsAndTools.languages}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Panel Unduh Langsung Kedua CV di Bawah */}
                    <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 print:hidden ${
                        darkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-red-50/60 border-red-200'
                    }`}>
                        <span className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                            Unduh file CV PDF resmi sesuai kebutuhan lamaran:
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                            <a
                                href={cvDocuments.dataAnalyst.pdfUrl}
                                download={cvDocuments.dataAnalyst.downloadName}
                                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white flex items-center gap-1.5 transition-colors shadow-sm"
                            >
                                <Download className="w-3.5 h-3.5" />
                                <span>Unduh CV Analis Data (PDF)</span>
                            </a>
                            <a
                                href={cvDocuments.webDev.pdfUrl}
                                download={cvDocuments.webDev.downloadName}
                                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white flex items-center gap-1.5 transition-colors shadow-sm"
                            >
                                <Download className="w-3.5 h-3.5" />
                                <span>Unduh CV Pengembangan Web (PDF)</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
