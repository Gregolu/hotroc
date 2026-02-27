"use client";

import { Download, MapPin, Calendar, Search, Filter, ChevronRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Mock data for topos
const toposData = [
  {
    id: 1,
    title: "Mise à jour Roc’in Bugey",
    site: "Bugey (Ain)",
    date: "2024-05-12",
    description: "Dernières mises à jour des voies du Bugey, incluant les nouveaux secteurs équipés récemment.",
    pdfUrl: "#", // Placeholder
  },
  {
    id: 8,
    title: "Secteur Crept - Nouvelles voies",
    site: "Bugey (Ain)",
    date: "2023-11-05",
    description: "Topo détaillé du secteur de Crept avec les 15 nouvelles voies équipées cette année.",
    pdfUrl: "#",
  },
  {
    id: 10,
    title: "Secteur Virieu - Classiques",
    site: "Bugey (Ain)",
    date: "2022-04-12",
    description: "Les grandes classiques de Virieu-le-Grand.",
    pdfUrl: "#",
  },
  {
    id: 11,
    title: "Secteur Contrevoz",
    site: "Bugey (Ain)",
    date: "2021-08-22",
    description: "Topo complet du site de Contrevoz.",
    pdfUrl: "#",
  },
  {
    id: 2,
    title: "Topo Presles - Secteur Chrysanthèmes",
    site: "Presles (Vercors)",
    date: "2023-08-20",
    description: "Grandes voies classiques et modernes sur les falaises de Presles.",
    pdfUrl: "#",
  },
  {
    id: 9,
    title: "Topo Presles - Secteur Fhara Kiri",
    site: "Presles (Vercors)",
    date: "2022-09-10",
    description: "Les voies mythiques du secteur Fhara Kiri rééquipées.",
    pdfUrl: "#",
  },
  {
    id: 3,
    title: "Les Cournouses",
    site: "Les cournouses (Vercors)",
    date: "2022-06-15",
    description: "Secteur sauvage du Vercors, idéal pour l'été.",
    pdfUrl: "#",
  },
  {
    id: 4,
    title: "Gorges de la Jonte",
    site: "La Jonte",
    date: "2021-09-10",
    description: "Escalade sur les magnifiques piliers de dolomie.",
    pdfUrl: "#",
  },
  {
    id: 5,
    title: "Couennes de Courchevel",
    site: "Courchevel (Savoie)",
    date: "2023-07-05",
    description: "Secteurs d'altitude pour grimper au frais.",
    pdfUrl: "#",
  },
  {
    id: 6,
    title: "Sélection Briançonnais",
    site: "Brianconnais",
    date: "2020-08-30",
    description: "Les plus belles falaises autour de Briançon.",
    pdfUrl: "#",
  },
  {
    id: 7,
    title: "Trip Kalymnos",
    site: "Kalymnos",
    date: "2019-10-15",
    description: "Le paradis de la colo en Grèce.",
    pdfUrl: "#",
  }
];

export default function ToposPage() {
  // State to track which sites are expanded
  const [expandedSites, setExpandedSites] = useState<Record<string, boolean>>({});
  // State for active filter
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const toggleSite = (site: string) => {
    setExpandedSites(prev => ({
      ...prev,
      [site]: !prev[site]
    }));
  };

  const handleFilterClick = (site: string) => {
    if (activeFilter === site) {
      // If clicking the already active filter, remove it and collapse it
      setActiveFilter(null);
      setExpandedSites(prev => ({
        ...prev,
        [site]: false
      }));
    } else {
      // Set new filter and automatically expand that site
      setActiveFilter(site);
      setExpandedSites(prev => ({
        ...prev,
        [site]: true
      }));
      // Scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const clearFilter = () => {
    // When clearing filter, also collapse the currently expanded site
    if (activeFilter) {
      setExpandedSites(prev => ({
        ...prev,
        [activeFilter]: false
      }));
    }
    setActiveFilter(null);
  };

  // Group topos by site
  const groupedTopos = toposData.reduce((acc, topo) => {
    if (!acc[topo.site]) {
      acc[topo.site] = [];
    }
    acc[topo.site].push(topo);
    return acc;
  }, {} as Record<string, typeof toposData>);

  // Get unique sites for filter
  const sites = Array.from(new Set(toposData.map(topo => topo.site)));

  // Get 3 most recent topos
  const recentTopos = [...toposData].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight border-b-4 border-orange-500 inline-block pb-2">
          Les Topos
        </h1>
        <div className="mt-8 bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg shadow-sm">
          <p className="text-lg text-slate-700 leading-relaxed italic">
            "Que deviendrait la grimpe si personne n’équipait de nouvelles voies… on serait contraint à grimper éternellement au même endroit pour faire et refaire les mêmes voies ! Hot Roc contribue grandement à l’équipement des falaises, et pour financer l’achat de points, perceuses, relais, etc…, il n’y a que les topos. Même si nous mettons à disposition sur ce site certains topos, n’hésitez pas à contribuer à l’équipement des falaises en achetant les topos, il n’y a que comme çà que le système peut fonctionner."
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Main Content - Topos List */}
        <div className="lg:w-2/3 space-y-12">
          {activeFilter && (
            <div className="bg-orange-100 text-orange-800 px-4 py-3 rounded-lg flex justify-between items-center">
              <span className="font-medium">Filtre actif : <strong>{activeFilter}</strong></span>
              <button 
                onClick={clearFilter}
                className="text-sm hover:underline font-bold"
              >
                Effacer le filtre
              </button>
            </div>
          )}

          {Object.entries(groupedTopos)
            .filter(([site]) => activeFilter === null || site === activeFilter)
            .map(([site, topos]) => {
            const isExpanded = expandedSites[site];
            const displayedTopos = isExpanded ? topos : topos.slice(0, 2);
            const hasMore = topos.length > 2;

            return (
              <section key={site} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300">
                <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white flex items-center uppercase tracking-wider">
                    <MapPin className="mr-3 h-6 w-6 text-orange-500" />
                    {site}
                  </h2>
                  <button 
                    onClick={() => handleFilterClick(site)}
                    className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-3 py-1 rounded-full transition-colors cursor-pointer"
                    title={`Voir tous les topos de ${site}`}
                  >
                    {topos.length} topo{topos.length > 1 ? 's' : ''}
                  </button>
                </div>
                
                <div className="divide-y divide-slate-100">
                  {displayedTopos.map((topo) => (
                    <div key={topo.id} className="p-6 sm:p-8 hover:bg-slate-50 transition-colors flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{topo.title}</h3>
                        <div className="flex items-center text-sm text-slate-500 mb-3">
                          <Calendar className="mr-1.5 h-4 w-4" />
                          Mise à jour : {new Date(topo.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <p className="text-slate-700">{topo.description}</p>
                      </div>
                      
                      <div className="mt-4 md:mt-0 flex-shrink-0 w-full md:w-auto">
                        <a 
                          href={topo.pdfUrl}
                          className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors shadow-sm w-full md:w-auto"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Télécharger
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {hasMore && !isExpanded && (
                  <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
                    <button 
                      onClick={() => handleFilterClick(site)}
                      className="text-orange-600 hover:text-orange-700 font-bold inline-flex items-center transition-colors group"
                    >
                      Voir les {topos.length - 2} autres topos pour {site}
                      <ChevronRight className="ml-1 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Sidebar */}
        <aside className="lg:w-1/3 space-y-8">
          {/* Search Widget */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center uppercase tracking-wider">
              <Search className="mr-2 h-5 w-5 text-orange-500" />
              Rechercher
            </h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Nom du topo, site..." 
                className="w-full pl-4 pr-10 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
              />
              <Search className="absolute right-3 top-3.5 h-5 w-5 text-slate-400" />
            </div>
          </div>

          {/* Filter Widget */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center uppercase tracking-wider">
              <Filter className="mr-2 h-5 w-5 text-orange-500" />
              Filtrer par site
            </h3>
            <ul className="space-y-2">
              {sites.map((site, index) => (
                <li key={index}>
                  <button 
                    onClick={() => handleFilterClick(site)}
                    className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-lg transition-colors group ${
                      activeFilter === site 
                        ? 'bg-orange-50 text-orange-700 font-bold' 
                        : 'hover:bg-slate-50 text-slate-700 hover:text-orange-600'
                    }`}
                  >
                    <span>{site}</span>
                    <ChevronRight className={`h-4 w-4 transition-opacity ${activeFilter === site ? 'opacity-100 text-orange-500' : 'opacity-0 group-hover:opacity-100'}`} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Updates Widget */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center uppercase tracking-wider">
              <Calendar className="mr-2 h-5 w-5 text-orange-500" />
              Derniers topos mis à disposition
            </h3>
            <div className="space-y-4">
              {recentTopos.map((topo) => (
                <div key={`recent-${topo.id}`} className="border-l-2 border-orange-500 pl-4 py-1">
                  <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{topo.title}</h4>
                  <div className="text-xs text-slate-500 mt-1 flex items-center">
                    <MapPin className="h-3 w-3 mr-1" /> {topo.site}
                  </div>
                  <div className="text-xs text-orange-600 font-medium mt-1">
                    {new Date(topo.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
