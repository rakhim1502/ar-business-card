import { Link, NavLink } from 'react-router-dom';
import { Aperture, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', label: 'Overview' },
  { to: '/profile', label: 'Profile' },
  { to: '/qr', label: 'QR & Card' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Aperture size={19} /></span>
          <span>AR<span className="brand-soft">.CARD</span></span>
        </Link>
        <nav className={`nav-links ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/ar" className="nav-cta" onClick={() => setOpen(false)}>Launch AR <span>↗</span></Link>
        </nav>
        <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
