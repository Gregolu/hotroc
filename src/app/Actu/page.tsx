import Image from "next/image";
import Link from "next/link";
import { Search, Filter, Calendar, User, ArrowRight } from "lucide-react";

// Mock data for news
const newsData = [
  {
    id: 1,
    title: "Sortie falaise pour les jeunes",
    date: "2026-02-27",
    author: "Bruno FARA",
    image: "/escalade_kids.jpg",
    excerpt: "Une belle journée de grimpe en perspective avec des conditions idéales pour nos jeunes grimpeurs.",
    content: "Texte riche de l'actualité...",
  },
  {
    id: 2,
    title: "Nouvelles voies équipées à Crept",
    date: "2026-02-15",
    author: "L'équipe d'équipement",
    image: "/miltiadis.jpg",
    excerpt: "Découvrez les 5 nouvelles voies équipées ce week-end sur le secteur principal de Crept.",
    content: "Texte riche de l'actualité...",
  },
  {
    id: 3,
    title: "Retour sur la compétition régionale",
    date: "2026-01-30",
    author: "Comité Directeur",
    image: "/prophete.jpg",
    excerpt: "Félicitations à tous nos compétiteurs qui ont brillé lors de la dernière étape régionale.",
    content: "Texte riche de l'actualité...",
  }
];

export default function ActuPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight border-b-4 border-orange-500 inline-block pb-2">
          Actualités
        </h1>
        <p className="text-xl text-slate-600 mt-4 max-w-3xl">
          Toutes les dernières nouvelles, sorties et informations du club Hot Roc.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content - Left Column */}
        <div className="lg:w-2/3 space-y-12">
          {newsData.map((news) => (
            <article key={news.id} className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-64 sm:h-80 w-full">
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center">
                    <Calendar className="mr-1.5 h-4 w-4 text-orange-500" />
                    {new Date(news.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                  <div className="flex items-center">
                    <User className="mr-1.5 h-4 w-4 text-orange-500" />
                    {news.author}
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-slate-900 mb-4 hover:text-orange-600 transition-colors">
                  <Link href={`/Actu/${news.id}`}>{news.title}</Link>
                </h2>
                
                <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                  {news.excerpt}
                </p>
                
                <Link 
                  href={`/Actu/${news.id}`} 
                  className="inline-flex items-center font-bold text-orange-600 hover:text-orange-700 group"
                >
                  Lire l'article complet
                  <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
          
          {/* Pagination Placeholder */}
          <div className="flex justify-center mt-12">
            <nav className="flex items-center gap-2">
              <button className="px-4 py-2 border border-slate-300 rounded-md text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>Précédent</button>
              <button className="px-4 py-2 bg-orange-600 text-white rounded-md font-medium">1</button>
              <button className="px-4 py-2 border border-slate-300 rounded-md text-slate-600 hover:bg-slate-50">2</button>
              <button className="px-4 py-2 border border-slate-300 rounded-md text-slate-600 hover:bg-slate-50">Suivant</button>
            </nav>
          </div>
        </div>

        {/* Sidebar - Right Column */}
        <aside className="lg:w-1/3 space-y-8">
          {/* Search Widget */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center uppercase tracking-wider">
              <Search className="mr-2 h-5 w-5 text-orange-500" />
              Rechercher
            </h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Mots-clés..." 
                className="w-full pl-4 pr-10 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-orange-500">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Filter Widget */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center uppercase tracking-wider">
              <Filter className="mr-2 h-5 w-5 text-orange-500" />
              Catégories
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="flex items-center justify-between text-slate-600 hover:text-orange-600 group">
                  <span className="group-hover:translate-x-1 transition-transform">Sorties Falaise</span>
                  <span className="bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full text-xs">12</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center justify-between text-slate-600 hover:text-orange-600 group">
                  <span className="group-hover:translate-x-1 transition-transform">Équipement</span>
                  <span className="bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full text-xs">8</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center justify-between text-slate-600 hover:text-orange-600 group">
                  <span className="group-hover:translate-x-1 transition-transform">Compétitions</span>
                  <span className="bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full text-xs">5</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center justify-between text-slate-600 hover:text-orange-600 group">
                  <span className="group-hover:translate-x-1 transition-transform">Vie du club</span>
                  <span className="bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full text-xs">15</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Latest News Widget */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider">
              Dernières News
            </h3>
            <div className="space-y-4">
              {newsData.slice(0, 3).map((news) => (
                <Link key={news.id} href={`/Actu/${news.id}`} className="flex gap-4 group">
                  <div className="relative h-16 w-16 flex-shrink-0 rounded-md overflow-hidden">
                    <Image src={news.image} alt={news.title} fill className="object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-orange-600 line-clamp-2 transition-colors">
                      {news.title}
                    </h4>
                    <span className="text-xs text-slate-500 mt-1 block">
                      {new Date(news.date).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
