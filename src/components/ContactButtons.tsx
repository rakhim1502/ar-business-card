import { Mail, Phone, Globe, MessageCircle } from 'lucide-react';
import { profile } from '../data/profile';

export default function ContactButtons({ compact = false }: { compact?: boolean }) {
  const actions = [
    { label: 'Call', href: `tel:${profile.phone.replace(/[^+\d]/g, '')}`, icon: Phone },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
    { label: 'Website', href: profile.website, icon: Globe, external: true },
    { label: 'WhatsApp', href: profile.whatsapp, icon: MessageCircle, external: true },
  ];
  return (
    <div className={`contact-actions ${compact ? 'contact-actions-compact' : ''}`}>
      {actions.map(({ label, href, icon: Icon, external }) => (
        <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="contact-action">
          <Icon size={16} /><span>{label}</span>
        </a>
      ))}
    </div>
  );
}
