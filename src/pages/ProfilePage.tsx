import { ArrowUpRight, MapPin, BriefcaseBusiness, Mail, Phone, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactButtons from '../components/ContactButtons';
import SocialLinks from '../components/SocialLinks';
import { displayName, profile } from '../data/profile';

export default function ProfilePage() {
  return (
    <div className="site-page">
      <Navbar />
      <main className="page-shell profile-page">
        <div className="container profile-layout">
          <div className="profile-main-card">
            <div className="profile-cover"><div className="cover-grid"/><span>AR DIGITAL IDENTITY</span><div className="profile-cover-orb"/></div>
            <div className="profile-page-avatar">{profile.firstName[0]}{profile.lastName[0]}</div>
            <div className="profile-details"><div className="section-kicker">PROFESSIONAL PROFILE</div><h1>{displayName}</h1><h2>{profile.position}</h2><p className="profile-company"><BriefcaseBusiness size={15} /> {profile.company}</p><p className="profile-description">{profile.description}</p><ContactButtons /><div className="profile-divider"/><div className="profile-contact-meta"><span><Mail size={15} />{profile.email}</span><span><Phone size={15} />{profile.phone}</span><span><Globe size={15} />{profile.website}</span><span><MapPin size={15} />{profile.address}</span></div><div className="profile-social-heading">CONNECT WITH ME</div><SocialLinks /><Link to="/ar" className="button-primary profile-ar-link">VIEW IN AUGMENTED REALITY <ArrowUpRight size={16}/></Link></div>
          </div>
          <aside className="profile-side-panel"><div className="section-kicker">THE AR EXPERIENCE</div><h3>More than a profile. <span>A presence.</span></h3><p>Scan the printed business card and see this identity rise from paper as a tracked holographic layer.</p><Link to="/ar" className="button-primary small">START AR <ArrowUpRight size={15}/></Link><div className="profile-side-art"><div className="side-ring ring-1"/><div className="side-ring ring-2"/><div className="side-cross">+</div></div></aside>
        </div>
      </main>
    </div>
  );
}
