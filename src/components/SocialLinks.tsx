import { Facebook, Instagram, Linkedin, Send, Youtube, MessageCircle, type LucideIcon } from 'lucide-react';
import { getSocialLinks } from '../data/profile';

const icons: Record<string, LucideIcon> = {
  telegram: Send,
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  youtube: Youtube,
  whatsapp: MessageCircle,
};

export default function SocialLinks({ light = false }: { light?: boolean }) {
  return (
    <div className={`social-links ${light ? 'social-links-light' : ''}`}>
      {getSocialLinks().map((item) => {
        const Icon = icons[item.key] || Send;
        return (
          <a key={item.key} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
}
