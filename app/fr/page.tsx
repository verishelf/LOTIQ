import LocalizedHome from '../../components/LocalizedHome';
import { localizedPageMetadata } from '../../lib/seo';
export const metadata=localizedPageMetadata('Logiciel de gestion pour concessionnaires | LOTIQ','LOTIQ relie l’inventaire, le reconditionnement, le service et les actions quotidiennes pour aider les concessionnaires à agir plus vite.','/fr','/',{locale:'fr',alternates:{fr:'/fr',en:'/',es:'/es',pt:'/pt'}});
export default function Page(){return <LocalizedHome locale="fr"/>}
