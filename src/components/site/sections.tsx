import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Heart, Sparkles, Shield, Sun, Sprout } from 'lucide-react';
import portrait from '@/assets/niki-portrait.jpg.asset.json';
import { biography, bookDescription, mission, siteConfig } from '@/lib/site-content';
import { BookCover } from './book-cover';
import { Reveal } from './reveal';
export function AuthorSection({ full = false }: { full?: boolean }) {
 return <section className={`author-section section-space ${full ? 'full-author' : ''}`}><div className="container author-grid"><Reveal className="portrait-composition"><div className="portrait-frame"><img src={portrait.url} alt="Niki Tucci, author of The Adventures of Clyde" loading="lazy" /></div><span className="portrait-caption">THE HEART BEHIND THE STORIES</span><span className="portrait-line"/></Reveal><Reveal className="author-copy"><span className="eyebrow">MEET THE AUTHOR</span><h2>A love for animals.<br/>A gift for <em>storytelling.</em></h2><div className="mini-rule"/><h3>Meet Niki Tucci</h3>{(full ? biography : biography.slice(0, 1)).map(p => <p key={p}>{p}</p>)}{!full && <><p>Discover the real-life inspiration behind Clyde — and the woman whose love for animals brought a superhero to life.</p><Link className="text-link" to="/about-the-author">More About Niki <ArrowRight size={18}/></Link></>}</Reveal></div></section>;
}
export function MissionSection() {
 return <section className="mission-section"><Reveal className="container mission-inner"><span className="eyebrow">MORE THAN A STORY</span><h2>Our Mission. Our Purpose.<br/><em>Our Story.</em></h2><span className="mission-star">✧</span><p>{mission}</p><span className="eyebrow mission-signoff">LITTLE READERS. LIMITLESS POSSIBILITIES.</span></Reveal></section>;
}
export function PurchaseButton() {
 return siteConfig.amazonUrl ? <a className="button" href={siteConfig.amazonUrl} target="_blank" rel="noopener noreferrer">Buy on Amazon <ArrowUpRight size={17}/></a> : <div className="purchase-pending"><button className="button" disabled>Buy on Amazon <ArrowUpRight size={17}/></button><small>Purchase link will be added soon.</small></div>;
}
export function BookSection({ full = false }: { full?: boolean }) {
 return <section className="book-section section-space"><div className="container book-grid"><Reveal className="book-display"><span className="eyebrow">A SMALL CAT. AN EXTRAORDINARY STORY.</span><div className="book-display-inner"><BookCover/></div><span className="book-byline">BY NIKI TUCCI</span></Reveal><Reveal className="book-copy"><span className="eyebrow">THE ADVENTURES OF CLYDE</span><h2>Meet your new<br/>little <em>superhero.</em></h2><h3>The Adventures of Clyde:<br/>The Radioactive Super Cat</h3>{(full ? bookDescription : bookDescription.slice(0, 2)).map(p => <p key={p}>{p}</p>)}{full ? <PurchaseButton/> : <Link className="button" to="/about-the-book">Discover Clyde’s Story <ArrowRight size={17}/></Link>}</Reveal></div>{full && <Themes/>}</section>;
}
export function Themes() {
 const themes = [{ title: 'Faith & Belief', icon: Sparkles }, { title: 'Courage & Confidence', icon: Shield }, { title: 'Overcoming Fear', icon: Sun }, { title: 'Kindness & Compassion', icon: Heart }, { title: 'Strength Through Challenges', icon: Sprout }];
 return <div className="container themes"><span className="eyebrow">BIG LESSONS FOR LITTLE HEARTS</span><div className="theme-grid">{themes.map(({ title, icon: Icon }) => <div key={title}><Icon size={25} strokeWidth={1.3}/><h3>{title}</h3></div>)}</div></div>;
}
export function ConnectBanner() { return <section className="connect-banner container"><div><span className="eyebrow">LET’S START A CONVERSATION</span><h2>Every connection has <em>a story.</em></h2></div><Link className="button button-outline" to="/contact">Get in Touch <ArrowUpRight size={17}/></Link></section>; }
