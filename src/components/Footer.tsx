import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <Image
              src="/logo_hotroc.png"
              alt="HotRoc Logo"
              width={150}
              height={50}
              className="h-12 w-auto object-contain mb-4 opacity-80"
            />
            <p className="text-sm text-gray-400 max-w-xs">
              Hot Roc : club escalade, loisir, compétition, équipement de falaise, affilié FFME.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider">Liens Rapides</h3>
            <ul className="space-y-2">
              <li><Link href="/Club" className="hover:text-orange-500 transition-colors">Le Club</Link></li>
              <li><Link href="/topos" className="hover:text-orange-500 transition-colors">Topos</Link></li>
              <li><Link href="/Actu" className="hover:text-orange-500 transition-colors">Actualités</Link></li>
              <li><Link href="/contact" className="hover:text-orange-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider">Légal</h3>
            <ul className="space-y-2">
              <li><Link href="/cgu" className="hover:text-orange-500 transition-colors">CGU</Link></li>
              <li><Link href="/politique-confidentialite" className="hover:text-orange-500 transition-colors">Politique de confidentialité</Link></li>
              <li><Link href="/admin" className="hover:text-orange-500 transition-colors">Administration</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} HotRoc. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
