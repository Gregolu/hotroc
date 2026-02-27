import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowLeft } from "lucide-react";

// Mock data for news (same as in Actu/page.tsx)
const newsData = [
  {
    id: 1,
    title: "Sortie falaise pour les jeunes",
    date: "2026-02-27",
    author: "Bruno FARA",
    image: "/escalade_kids.jpg",
    content: "Une belle journée de grimpe en perspective avec des conditions idéales pour nos jeunes grimpeurs. Le départ est prévu à 8h00 sur le parking habituel. N'oubliez pas votre matériel, de l'eau et un pique-nique. Les encadrants seront présents pour assurer la sécurité et conseiller les participants sur les différentes voies adaptées à leur niveau.",
  },
  {
    id: 2,
    title: "Nouvelles voies équipées à Crept",
    date: "2026-02-15",
    author: "L'équipe d'équipement",
    image: "/miltiadis.jpg",
    content: "Découvrez les 5 nouvelles voies équipées ce week-end sur le secteur principal de Crept. Les cotations vont du 5c au 7b, offrant de nouveaux défis pour tous les niveaux. Un grand merci aux bénévoles qui ont passé leur week-end suspendus dans le baudrier pour nettoyer et équiper ces magnifiques lignes.",
  },
  {
    id: 3,
    title: "Retour sur la compétition régionale",
    date: "2026-01-30",
    author: "Comité Directeur",
    image: "/prophete.jpg",
    content: "Félicitations à tous nos compétiteurs qui ont brillé lors de la dernière étape régionale. Plusieurs podiums sont à célébrer dans les catégories jeunes et séniors. L'entraînement porte ses fruits et nous sommes fiers de l'engagement de chacun. Prochain rendez-vous le mois prochain pour les championnats départementaux !",
  }
];

export default async function NewsArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const article = newsData.find(n => n.id === parseInt(resolvedParams.id));

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Article introuvable</h1>
        <Link href="/Actu" className="text-orange-600 hover:underline">Retour aux actualités</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/Actu" className="inline-flex items-center text-slate-500 hover:text-orange-600 mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour aux actualités
      </Link>

      <article className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="relative h-64 sm:h-96 w-full">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="p-8 md:p-12">
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 mb-6 border-b border-slate-100 pb-6">
            <div className="flex items-center">
              <Calendar className="mr-2 h-5 w-5 text-orange-500" />
              {new Date(article.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="flex items-center">
              <User className="mr-2 h-5 w-5 text-orange-500" />
              {article.author}
            </div>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
            {article.title}
          </h1>
          
          <div className="prose prose-lg prose-slate max-w-none">
            <p className="text-slate-700 leading-relaxed">
              {article.content}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
