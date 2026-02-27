import Link from "next/link";
import { FileText, Info } from "lucide-react";

export default function ClubPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 uppercase tracking-tight border-b-4 border-orange-500 inline-block pb-2">
        Le Club
      </h1>

      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-slate-100 mb-12">
        <div className="prose prose-lg prose-slate max-w-none">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <Info className="mr-3 text-orange-500 h-6 w-6" />
            Présentation du club d’escalade HOT ROC
          </h2>
          
          <p className="mb-6 text-slate-700 leading-relaxed">
            Pour connaître l’histoire du club HOT ROC, lire l’histoire du club par l’actuel président 
            (<Link href="/Actu" className="text-orange-600 hover:text-orange-700 underline font-medium">lien vers un article d'actualité qui parlera de l'histoire du club</Link>).
          </p>

          <p className="mb-6 text-slate-700 leading-relaxed">
            Le club n’a plus de mur d’escalade en propre depuis 2007, nous sommes surtout centrés sur l’équipement des voies 
            (matériel à la disposition des adhérents) et nous organisons quelques rassemblements informels pour des week-ends ou les congés.
          </p>

          <p className="mb-6 text-slate-700 leading-relaxed">
            Le prix de la cotisation restant le plus bas possible afin d’offrir une assurance aux grimpeurs 100% autonomes. 
            Les demandes de formations « diplômantes » des adhérents sont relayées au Comité Départemental FFME. 
            Le Club édite le topo-guide d’escalade Roc’in Bugey.
          </p>

          <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-orange-500 my-8">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Adhérer au club</h3>
            <p className="text-slate-700 mb-0">
              Nous ne pratiquons pas de sorties organisées et le coût de cette adhésion ne couvre que l’assurance fédérale 
              (recherches en cas d’accident, etc..) et les frais postaux du club.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center p-8 bg-orange-50 rounded-xl border border-orange-100">
          <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center">
            Plus de Renseignements sur l’adhésion 2026 et sur le club
          </h3>
          <p className="text-slate-600 mb-8 text-center max-w-2xl">
            Téléchargez notre formulaire d'adhésion pour nous rejoindre et profiter de l'assurance fédérale.
          </p>
          <a 
            href="/fiche_adhesion_2026.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-all transform hover:scale-105 shadow-lg w-full sm:w-auto"
          >
            <FileText className="mr-2 h-6 w-6" />
            Télécharger le Formulaire d'adhésion
          </a>
        </div>
      </div>
    </div>
  );
}
