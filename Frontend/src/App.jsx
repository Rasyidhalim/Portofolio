import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ThreeBackground from './components/ThreeBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
import CvModal from './components/CvModal';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('theme');
        if (saved) return saved === 'dark';
        return false;
    });

    const [isCvOpen, setIsCvOpen] = useState(false);
    const [cvTab, setCvTab] = useState('dataAnalyst');
    const [activeProjectTab, setActiveProjectTab] = useState('all');

    const handleOpenCv = (tab = 'dataAnalyst') => {
        setCvTab(tab);
        setIsCvOpen(true);
    };

    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    return (
        <div className={`relative min-h-screen transition-colors duration-300 font-sans selection:bg-red-600 selection:text-white ${
            darkMode ? 'bg-[#0b0c10] text-slate-100' : 'bg-white text-slate-900'
        }`}>
            {/* Latar Belakang Ambien Mode Terang */}
            {!darkMode && (
                <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                    <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[950px] h-[550px] bg-gradient-to-b from-red-100/35 via-amber-50/30 to-transparent rounded-full blur-3xl opacity-70" />
                    <div className="absolute top-[30%] -left-32 w-[600px] h-[600px] bg-gradient-to-tr from-amber-100/30 via-rose-50/20 to-transparent rounded-full blur-3xl opacity-60" />
                    <div className="absolute top-[60%] -right-32 w-[650px] h-[650px] bg-gradient-to-bl from-red-100/25 via-amber-50/20 to-transparent rounded-full blur-3xl opacity-60" />
                    <div
                        className="absolute inset-0 opacity-[0.02]"
                        style={{
                            backgroundImage: 'radial-gradient(#dc2626 1px, transparent 1px)',
                            backgroundSize: '24px 24px',
                        }}
                    />
                </div>
            )}

            {/* Latar Belakang Kanvas 3D Interaktif */}
            <ThreeBackground darkMode={darkMode} />

            {/* Navigasi Atas */}
            <Navbar
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                onOpenCv={() => handleOpenCv('dataAnalyst')}
            />

            {/* Bagian Utama */}
            <main>
                <Hero
                    darkMode={darkMode}
                    onOpenCv={handleOpenCv}
                />
                <About
                    darkMode={darkMode}
                    onOpenCv={handleOpenCv}
                    onSelectProjectCategory={setActiveProjectTab}
                />
                <Skills
                    darkMode={darkMode}
                />
                <Projects
                    darkMode={darkMode}
                    activeTab={activeProjectTab}
                    setActiveTab={setActiveProjectTab}
                />
                <Experience
                    darkMode={darkMode}
                />
                <Certificates
                    darkMode={darkMode}
                />
                <Contact
                    darkMode={darkMode}
                    onOpenCv={handleOpenCv}
                />
            </main>

            {/* Bagian Bawah */}
            <Footer darkMode={darkMode} />

            {/* Modal Pratinjau & Unduh CV */}
            <CvModal
                isOpen={isCvOpen}
                onClose={() => setIsCvOpen(false)}
                darkMode={darkMode}
                initialTab={cvTab}
            />

            {/* Tombol Kembali ke Atas */}
            <ScrollToTop darkMode={darkMode} />
        </div>
    );
}
