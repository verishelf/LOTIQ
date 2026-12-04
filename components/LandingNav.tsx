'use client';
import Link from 'next/link';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, BarChart3, CarFront, ChevronDown, CircleCheck, GitBranch, LayoutDashboard, Menu, MessageSquareText, Sparkles, Wrench, X } from 'lucide-react';
const productLinks=[['Overview','See the dealership control tower.','/product',<LayoutDashboard size={16}/>],['AI Operations','Evidence-backed daily decisions.','/product/ai-operations',<Sparkles size={16}/>],['Inventory','Find aging and profit risk.','/product/inventory',<CarFront size={16}/>],['Recon','Move vehicles to the front line.','/product/recon',<Wrench size={16}/>]] as const;
const solutionLinks=[['Service recovery','Recover declined work and follow-ups.','/solutions/service-recovery',<MessageSquareText size={16}/>],['Action center','Assign the next best work.','/solutions/action-center',<CircleCheck size={16}/>],['Analytics','Track operational performance.','/solutions/analytics',<BarChart3 size={16}/>],['Integrations','Connect your dealership stack.','/solutions/integrations',<GitBranch size={16}/>]] as const;
const languages=[['English','/'],['Español','/es'],['Français','/fr'],['Português','/pt']];

export default function LandingNav(){
  const [open,setOpen]=useState<'product'|'solutions'|null>(null);
  const [mobileOpen,setMobileOpen]=useState(false);
  const close=()=>{setOpen(null);setMobileOpen(false)};

  return <div className="landing-nav-shell">
    <nav className="landing-nav container">
      <Link className="brand" href="/" onClick={close}><span className="brand-mark">LQ</span> LOTIQ</Link>
      <div className="landing-links">
        <div className="nav-dropdown">
          <button className={`nav-menu-button ${open==='product'?'active':''}`} onClick={()=>setOpen(open==='product'?null:'product')}>Product <ChevronDown size={14}/></button>
          {open==='product'&&<Dropdown title="The LOTIQ platform" description="One operating picture for every dealership department." links={productLinks} close={close}/>}
        </div>
        <div className="nav-dropdown">
          <button className={`nav-menu-button ${open==='solutions'?'active':''}`} onClick={()=>setOpen(open==='solutions'?null:'solutions')}>Solutions <ChevronDown size={14}/></button>
          {open==='solutions'&&<Dropdown title="Built around the work" description="Move from signal to action across the dealership." links={solutionLinks} close={close}/>}
        </div>
        <a href="/#how" onClick={close}>How It Works</a>
        <a href="/#pricing" onClick={close}>Pricing</a>
        <details className="nav-language"><summary>Language</summary><div>{languages.map(([label,href])=><Link href={href} key={href} onClick={close}>{label}</Link>)}</div></details>
      </div>
      <button className="mobile-menu-toggle" aria-label="Open menu" aria-expanded={mobileOpen} onClick={()=>setMobileOpen(true)}><Menu size={21}/></button>
      <div className="landing-actions"><Link className="link-btn" href="/login">Sign In</Link><Link className="primary-btn" href="/demo" data-track-event="demo_cta_click" data-track-location="header">Request a demo</Link></div>
    </nav>
    {/* Keep fixed overlays outside the header's backdrop-filter containing block. */}
    {mobileOpen&&createPortal(<>
      <button className="mobile-menu-overlay" aria-label="Close menu" onClick={close}/>
      <aside className="mobile-menu-drawer" aria-label="Mobile navigation">
        <div className="mobile-menu-head"><strong>LOTIQ</strong><button className="mobile-menu-close" aria-label="Close menu" onClick={close}><X size={20}/></button></div>
        <Link href="/product" onClick={close}>Product overview <ArrowRight size={15}/></Link>
        <Link href="/product/ai-operations" onClick={close}>AI Operations <ArrowRight size={15}/></Link>
        <Link href="/product/inventory" onClick={close}>Inventory <ArrowRight size={15}/></Link>
        <Link href="/product/recon" onClick={close}>Recon <ArrowRight size={15}/></Link>
        <Link href="/solutions/service-recovery" onClick={close}>Solutions <ArrowRight size={15}/></Link>
        <Link href="/#how" onClick={close}>How It Works <ArrowRight size={15}/></Link>
        <Link href="/#pricing" onClick={close}>Pricing <ArrowRight size={15}/></Link>
        <details className="mobile-menu-language">
          <summary><span>Language</span><ChevronDown size={16}/></summary>
          <div className="mobile-language-options">{languages.map(([label,href])=><Link href={href} key={href} onClick={close}>{label}</Link>)}</div>
        </details>
        <Link className="primary-btn mobile-menu-cta" href="/demo" data-track-event="demo_cta_click" data-track-location="mobile-menu" onClick={close}>Request a demo</Link><Link className="mobile-menu-signin" href="/login" onClick={close}>Sign In</Link>
      </aside>
    </>,document.body)}
  </div>;
}

function Dropdown({title,description,links,close}:{title:string;description:string;links:readonly (readonly [string,string,string,React.ReactNode])[];close:()=>void}){return <div className="nav-dropdown-panel"><div className="nav-dropdown-intro"><span className="eyebrow">{title}</span><p>{description}</p></div><div className="nav-dropdown-grid">{links.map(([label,text,href,icon])=><Link href={href} key={label} onClick={close}><span className="nav-dropdown-icon">{icon}</span><span><b>{label}</b><small>{text}</small></span><ArrowRight size={13}/></Link>)}</div></div>}
