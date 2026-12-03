import { Link } from 'react-router-dom';
import { ArrowUpRight, ScanLine } from 'lucide-react';
import Navbar from '../components/Navbar';
import QRGenerator from '../components/QRGenerator';
import BusinessCardDesigner from '../components/BusinessCardDesigner';

export default function QRPage() {
  return (
    <div className="site-page">
      <Navbar />
      <main className="page-shell">
        <div className="container page-heading"><div className="section-kicker">YOUR PERSONAL AR ENTRY POINT</div><h1>QR & business <span>card studio.</span></h1><p>Generate a launch QR, prepare a matching print design, then compile that exact design as your AR image target.</p><Link to="/target-compiler" className="text-link">Open MindAR target compiler <ArrowUpRight size={15} /></Link></div>
        <div className="container page-content-stack"><QRGenerator /><BusinessCardDesigner /><div className="compiler-cta"><div className="compiler-cta-icon"><ScanLine size={21} /></div><div><strong>Next: create the image target</strong><p>The PNG you export above is the visual reference. Convert it into MindAR’s .mind file before using custom-card mode.</p></div><Link to="/target-compiler" className="button-primary small">COMPILE TARGET <ArrowUpRight size={15} /></Link></div></div>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><span>AR.CARD — print, scan, connect.</span><Link to="/" className="footer-tool">Back home ↗</Link></div></footer>
    </div>
  );
}
