import React, { useState } from 'react';
import { projectCategories, projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import FolderCard from './FolderCard';
import '../styles/projects.css';

export default function Projects({ darkMode, activeTab: controlledTab, setActiveTab: setControlledTab }) {
    const [internalTab, setInternalTab] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);

    const activeTab = controlledTab ?? internalTab;
    const setActiveTab = setControlledTab ?? setInternalTab;

    const filtered = activeTab === 'all'
        ? projects
        : projects.filter((p) => p.category === activeTab);

    return (
        <section id="projects" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Galeri Proyek */}
                <div className="max-w-3xl mb-10 text-left">
                    <p className="text-xs uppercase font-bold tracking-[0.25em] text-neutral-500 mb-2.5">
                        KARYA PILIHAN
                    </p>
                    <h2 className={`text-4xl sm:text-5xl font-extrabold tracking-tight mb-3.5 ${darkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                        Proyek Unggulan.
                    </h2>
                    <p className={`text-sm sm:text-base leading-relaxed max-w-xl ${darkMode ? 'text-neutral-400' : 'text-slate-600'
                        }`}>
                        Jelajahi hasil karya pengembangan web fullstack dan analisis data saya. Klik folder untuk melihat rincian proyek.
                    </p>
                </div>

                {/* Filter Tab Kategori */}
                <div className="flex flex-wrap items-center gap-2 mb-10">
                    {projectCategories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 ${activeTab === cat.id
                                    ? 'bg-red-600 text-white font-bold shadow-md shadow-red-600/20'
                                    : darkMode
                                        ? 'bg-zinc-900/80 text-slate-400 hover:text-white border border-zinc-800'
                                        : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 shadow-sm'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Grid Galeri Proyek - Folder Animasi */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
                    {filtered.map((project) => (
                        <FolderCard
                            key={project.id}
                            project={project}
                            onClick={setSelectedProject}
                            darkMode={darkMode}
                        />
                    ))}
                </div>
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
