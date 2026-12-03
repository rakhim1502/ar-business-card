import { ArrowDown, ArrowUpRight, ScanLine, Sparkles, WandSparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { displayName, profile } from '../data/profile';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grid-glow" />
      <div className="container hero-layout">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="eyebrow"><span className="pulse-dot" /> THE NEXT GENERATION OF NETWORKING</div>
          <h1>Your Identity in <span>Augmented</span> Reality.</h1>
          <p className="hero-description">A business card should do more than share a number. Turn a printed card into a living digital experience — instantly, right inside the browser.</p>
          <div className="hero-actions">
            <Link to="/ar" className="button-primary"><ScanLine size={18} /> START AR EXPERIENCE <ArrowUpRight size={17} /></Link>
            <a href="#how-it-works" className="button-quiet">Discover how <ArrowDown size={16} /></a>
          </div>
          <div className="hero-meta"><span><Sparkles size={14} /> No app installation</span><i /> <span>WebAR · Image tracking</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="floating-chip chip-top"><WandSparkles size={15} /> REAL-TIME HOLOGRAM</div>
          <div className="glass-profile-card">
            <div className="card-topline"><span>AR IDENTITY</span><span className="live-indicator">LIVE</span></div>
            <div className="profile-avatar">{profile.firstName[0]}{profile.lastName[0]}<span /></div>
            <div className="visual-name">{displayName}</div>
            <div className="visual-role">{profile.position}</div>
            <div className="visual-company">{profile.company}</div>
            <div className="visual-divider" />
            <div className="visual-links"><span>in</span><span>◎</span><span>↗</span><span>✉</span></div>
            <div className="visual-card-glow" />
          </div>
          <div className="floating-chip chip-bottom"><span className="tiny-scan" /> IMAGE TARGET LOCKED</div>
          <div className="visual-caption">YOUR CARD, REIMAGINED.</div>
        </motion.div>
      </div>
      <div className="container hero-bottom"><span>SCROLL TO EXPLORE</span><div /></div>
    </section>
  );
}
