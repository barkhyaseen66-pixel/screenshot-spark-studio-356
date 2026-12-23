import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowRight, Menu, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
const navigation = [{ label: 'Home', to: '/' }, { label: 'About the Author', to: '/about-the-author' }, { label: 'About the Book', to: '/about-the-book' }, { label: 'Platforms', to: '/platforms' }, { label: 'Contact', to: '/contact' }] as const;
export function Brand({ footer = false }: { footer?: boolean }) {
  return <Link to="/" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label="Niki Tucci Books home"><span>Niki Tucci<span className="brand-dot">.</span></span><small>B O O K S</small></Link>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setHydrated(true); const onScroll = () => setScrolled(window.scrollY > 20); onScroll(); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  return <header className={`site-header ${scrolled ? 'scrolled' : ''}`}><div className="header-inner"><Brand /><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(n => <Link key={n.to} to={n.to} className={path === n.to ? 'active' : ''}>{n.label}</Link>)}</nav><Link to="/about-the-book" className="button header-cta">Explore the Book <ArrowUpRight size={15}/></Link>{hydrated && <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>}</div>{open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(n => <Link key={n.to} to={n.to}>{n.label}<ArrowRight size={17}/></Link>)}</nav>}</header>;
}
export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><Brand footer/><p>Meaningful stories.<br/>Extraordinary little adventures.</p><small className="asset-note">Official brand logos to be supplied.</small></div><div><span className="eyebrow">EXPLORE</span><div className="footer-links">{navigation.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}</div></div><div className="footer-invitation"><span className="eyebrow">A LITTLE COURAGE GOES A LONG WAY</span><h3>A new adventure<br/>starts with a story.</h3><Link to="/platforms" className="text-link">Find the Book <ArrowUpRight size={18}/></Link></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Niki Tucci Books. All rights reserved.</span><span>Stories with heart. Adventures with purpose.</span></div></footer>;
}
