import { ArrowUpRight, Camera, Fingerprint, Smartphone, ScanLine, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SocialLinks from '../components/SocialLinks';
import { displayName, profile } from '../data/profile';

const steps = [
  { number: '01', icon: ScanLine, title: 'Scan the QR code', text: 'A quick scan opens your WebAR profile in a mobile browser. No app download required.' },
  { number: '02', icon: Camera, title: 'Point at the card', text: 'MindAR recognises the complete printed business-card design as an image target.' },
  { number: '03', icon: Sparkles, title: 'Meet your AR identity', text: 'A floating holographic profile appears, with real contact and social links.' },
];

export default function Home() {
  return (
    <div className="site-page">
      <Navbar />
      <Hero />
      <section className="trust-strip"><div className="container trust-inner"><span>BUILT FOR THE REAL WORLD</span><div><Zap size={16} /> Real-time image tracking</div><div><Smartphone size={16} /> Browser-first experience</div><div><ShieldCheck size={16} /> No app installation</div></div></section>
      <section className="how-section" id="how-it-works">
        <div className="container">
          <div className="section-heading centered"><div className="section-kicker">FROM PAPER TO DIGITAL</div><h2>Three steps. <span>One new dimension.</span></h2><p>QR opens the experience. Image tracking brings your physical card to life.</p></div>
          <div className="steps-grid">{steps.map(({ number, icon: Icon, title, text }) => <article className="step-card" key={number}><div className="step-number">{number}</div><div className="step-icon"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="identity-section"><div className="container identity-layout"><div><div className="section-kicker">A BETTER FIRST IMPRESSION</div><h2>Your contact details deserve <span>more than ink.</span></h2><p>Bring your professional identity together in one place: direct calling, email, socials, website and a subtle 3D moment that people remember.</p><Link to="/profile" className="button-outline">Explore digital profile <ArrowUpRight size={16} /></Link></div><div className="identity-preview"><div className="identity-preview-glow" /><div className="identity-mini-card"><span className="mini-label">DIGITAL PROFILE</span><div className="mini-avatar">{profile.firstName[0]}{profile.lastName[0]}</div><strong>{displayName}</strong><small>{profile.position} · {profile.company}</small><SocialLinks light /></div><div className="mini-orbit orbit-left" /><div className="mini-orbit orbit-right" /></div></div></section>
      <section className="qr-guide-section"><div className="container qr-guide-layout"><div className="qr-guide-copy"><div className="section-kicker">THE QR IS JUST THE START</div><h2>QR opens the door. <span>AR does the magic.</span></h2><p>QR kod kamerani ochish uchun web sahifaga olib boradi. Keyin MindAR qog‘ozdagi QR’ni emas, tashrif qog‘ozining butun vizual dizaynini kuzatadi.</p><div className="qr-guide-points"><span><Fingerprint size={17} /> Full-card image target</span><span><Camera size={17} /> Live camera tracking</span></div><Link to="/qr" className="button-primary">CREATE YOUR QR CARD <ArrowUpRight size={16} /></Link></div><div className="qr-guide-art"><div className="guide-paper"><div className="guide-paper-logo">AR<span>.CARD</span></div><div className="guide-paper-line"/><div className="guide-paper-name">{displayName}</div><div className="guide-paper-role">{profile.position}</div><div className="guide-paper-qr"><span/><span/><span/><span/><span/><span/><span/><span/><span/></div><div className="guide-paper-caption">SCAN TO EXPERIENCE AR</div></div><div className="guide-scan-rings"><i/><i/><i/></div></div></div></section>
      <footer className="site-footer"><div className="container footer-inner"><Link to="/" className="brand"><span className="brand-mark"><ScanLine size={17} /></span><span>AR<span className="brand-soft">.CARD</span></span></Link><span>© {new Date().getFullYear()} AR Business Card. Built for the next dimension.</span><Link to="/target-compiler" className="footer-tool">Target compiler <ArrowUpRight size={13} /></Link></div></footer>
    </div>
  );
}
