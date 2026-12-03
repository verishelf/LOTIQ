import Link from 'next/link';
import LandingNav from './LandingNav';
import SiteFooter from './SiteFooter';
import { siteName, siteUrl } from '../lib/seo';

type Section={title:string;body:string[];bullets?:string[]};
type Props={title:string;description:string;slug:string;englishPath:string;sections:Section[];faqs:{question:string;answer:string}[];related:{label:string;href:string}[]};

export default function SpanishGuidePage({title,description,slug,englishPath,sections,faqs,related}:Props){
  const pageUrl=new URL(`/es/recursos/${slug}`,siteUrl).toString();
  const faqEntities=faqs.map(faq=>({'@type':'Question',name:faq.question,acceptedAnswer:{'@type':'Answer',text:faq.answer}}));
  const structuredData={'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':`${siteUrl}/#organization`,name:siteName,url:siteUrl},
    {'@type':'SoftwareApplication','@id':`${siteUrl}/#software`,name:siteName,applicationCategory:'BusinessApplication',operatingSystem:'Web',url:siteUrl,description:'Inteligencia operativa para concesionarios de autos.'},
    {'@type':'WebPage','@id':`${pageUrl}#webpage`,url:pageUrl,name:title,description,inLanguage:'es-US',isPartOf:{'@id':`${siteUrl}/#website`},breadcrumb:{'@id':`${pageUrl}#breadcrumb`}},
    {'@type':'Article','@id':`${pageUrl}#article`,headline:title,description,inLanguage:'es-US',mainEntityOfPage:{'@id':`${pageUrl}#webpage`},author:{'@id':`${siteUrl}/#organization`},publisher:{'@id':`${siteUrl}/#organization`}},
    {'@type':'BreadcrumbList','@id':`${pageUrl}#breadcrumb`,itemListElement:[{'@type':'ListItem',position:1,name:'LOTIQ',item:siteUrl},{'@type':'ListItem',position:2,name:'Recursos',item:new URL('/es/recursos',siteUrl).toString()},{'@type':'ListItem',position:3,name:title,item:pageUrl}]},
    {'@type':'FAQPage','@id':`${pageUrl}#faq`,inLanguage:'es-US',mainEntity:faqEntities}
  ]};
  return <main lang="es"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/><LandingNav/><article className="seo-guide"><header className="seo-guide-hero"><div className="container"><div className="eyebrow">Guía de operaciones para concesionarios</div><h1>{title}</h1><p>{description}</p><div className="seo-guide-actions"><Link className="primary-btn" href="/signup?plan=growth">Comenzar con LOTIQ</Link><Link className="secondary-btn" href="/es/precios">Ver precios</Link></div></div></header><div className="container seo-guide-layout"><aside className="seo-guide-toc"><strong>En esta guía</strong>{sections.map(section=><a href={`#${section.title.toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g,'-')}`} key={section.title}>{section.title}</a>)}<a href="#preguntas">Preguntas frecuentes</a></aside><div className="seo-guide-content"><p className="seo-guide-lead">Los equipos de un concesionario no necesitan otro panel desconectado. Necesitan una capa operativa clara que conecte los datos existentes con la próxima acción y su responsable.</p>{sections.map(section=><section id={section.title.toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g,'-')} className="seo-guide-section" key={section.title}><h2>{section.title}</h2>{section.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{section.bullets&&<ul>{section.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul>}</section>)}<section id="preguntas" className="seo-guide-section"><h2>Preguntas frecuentes</h2><div className="seo-faqs">{faqs.map(faq=><details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section><section className="seo-guide-related"><h2>Explora LOTIQ</h2><p>Conoce cómo la capa operativa conecta el resto del trabajo del concesionario.</p><div>{related.map(link=><Link href={link.href} key={link.href}>{link.label} →</Link>)}</div><p className="seo-guide-language-note">¿Prefieres leer en inglés? <Link href={englishPath}>Ver la versión en inglés</Link>.</p></section></div></div></article><SiteFooter locale="es"/></main>;
}
