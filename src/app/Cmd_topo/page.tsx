import Image from "next/image";
import { ShoppingCart, FileText, CheckCircle } from "lucide-react";

export default function CmdTopoPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight border-b-4 border-orange-500 inline-block pb-2">
          Commande Topo
        </h1>
        <p className="text-xl text-slate-600 mt-4 max-w-3xl mx-auto">
          Découvrez et commandez le topo-guide officiel du club Hot Roc.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left Side - Image */}
          <div className="relative h-96 lg:h-auto bg-slate-100 flex items-center justify-center p-8">
            <div className="relative w-full max-w-md aspect-[3/4] shadow-2xl rounded-lg overflow-hidden transform hover:scale-105 transition-transform duration-500">
              <Image
                src="/Topo_Hotroc_Couverture.jpg"
                alt="Couverture Topo Roc-In Bugey 2020"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="p-10 md:p-16 flex flex-col justify-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-800 font-bold text-sm mb-6 uppercase tracking-wider w-max">
              Édition 2020
            </div>
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Le topo-guide ROC’in BUGEY 2020 est disponible
            </h2>
            
            <div className="text-2xl font-bold text-orange-600 mb-8 flex items-center">
              <span className="text-4xl mr-2">18 €</span>
              <span className="text-sm text-slate-500 font-normal">(prix conseillé)</span>
            </div>

            <div className="prose prose-lg prose-slate mb-10">
              <p className="text-slate-700 leading-relaxed mb-4">
                Il présente les falaises de <strong>Crept/Seillonaz</strong>, <strong>Virieu le Grand</strong>, <strong>Parves</strong> et <strong>Essieu/Contrevoz</strong> !
              </p>
              
              <ul className="space-y-3 mb-6 list-none pl-0">
                <li className="flex items-center text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  L’édition ROC’in BUGEY 2020 fait 184 pages
                </li>
                <li className="flex items-center text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  681 longueurs répertoriées
                </li>
              </ul>

              <p className="text-slate-600 italic bg-slate-50 p-4 rounded-lg border-l-4 border-slate-300">
                Le topo est disponible dans les boutiques spécialisées Vieux Campeur ou Expé et sur commande.
              </p>
            </div>

            <div className="mt-auto pt-8 border-t border-slate-100">
              <a 
                href="/bon-commande-topo-rocinbugey_web.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-5 text-xl font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-all transform hover:scale-105 shadow-xl w-full sm:w-auto group"
              >
                <ShoppingCart className="mr-3 h-6 w-6 group-hover:animate-bounce" />
                Commander le topo
              </a>
              <p className="text-sm text-slate-500 mt-4 text-center sm:text-left flex items-center justify-center sm:justify-start">
                <FileText className="h-4 w-4 mr-1.5" />
                Télécharge le bon de commande au format PDF
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
