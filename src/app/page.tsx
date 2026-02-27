import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Facebook } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-fixed bg-center bg-cover" style={{ backgroundImage: "url('/panorama_crept_small.jpg')" }}>
        <div className="absolute inset-0 z-0 bg-black/50"></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight uppercase drop-shadow-lg">
            Hot Roc
          </h1>
          <p className="text-xl md:text-3xl text-gray-200 font-medium mb-10 drop-shadow-md">
            Club escalade, loisir, compétition, équipement de falaise, affilié FFME.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/Club" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              <Users className="mr-2 h-5 w-5" />
              Rejoindre le club
            </Link>
            <Link 
              href="/Cmd_topo" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-slate-900 bg-white hover:bg-gray-100 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Commander le topo
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 border-b-2 border-slate-200 pb-4">
            <h2 className="text-4xl font-bold text-slate-900 uppercase tracking-tight">Dernières Actualités</h2>
            <Link href="/Actu" className="text-orange-600 hover:text-orange-700 font-semibold flex items-center group">
              Toutes les actus 
              <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Placeholder for news - in a real app this would be fetched from a DB */}
            {[1, 2, 3].map((item) => (
              <article key={item} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                <div className="relative h-48 w-full">
                  <Image
                    src={item === 1 ? "/escalade_kids.jpg" : item === 2 ? "/miltiadis.jpg" : "/prophete.jpg"}
                    alt={`Actualité ${item}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-orange-600 font-semibold mb-2">27 Février 2026</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">
                    {item === 1 ? "Sortie falaise pour les jeunes" : item === 2 ? "Nouvelles voies équipées à Crept" : "Retour sur la compétition régionale"}
                  </h3>
                  <p className="text-slate-600 mb-4 line-clamp-3">
                    Découvrez les dernières informations concernant notre club et nos activités. Une belle journée de grimpe en perspective avec des conditions idéales...
                  </p>
                  <Link href="/Actu" className="text-slate-900 font-medium hover:text-orange-600 inline-flex items-center">
                    Lire la suite <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Links Section */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24">
            
            {/* Facebook Link */}
            <a 
              href="https://www.facebook.com/people/Hot-Roc/100068443700963/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center group"
            >
              <div className="bg-blue-600 p-4 rounded-full text-white mb-3 group-hover:bg-blue-700 transition-colors shadow-md">
                <Facebook className="h-8 w-8" />
              </div>
              <span className="text-slate-700 font-medium group-hover:text-blue-600 transition-colors">
                Suivez-nous sur Facebook
              </span>
            </a>

            {/* FFME Link */}
            <a 
              href="https://www.ffme.fr/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center group"
            >
              <div className="relative h-16 w-48 mb-3 grayscale group-hover:grayscale-0 transition-all duration-300">
                <Image
                  src="/ffme-logo-horizontal.jpg"
                  alt="Logo FFME"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-slate-700 font-medium group-hover:text-orange-600 transition-colors">
                Club affilié FFME
              </span>
            </a>

          </div>
        </div>
      </section>
    </div>
  );
}
