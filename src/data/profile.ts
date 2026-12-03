export type SocialProfile = {
  telegram: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
  whatsapp: string;
};

export type BusinessProfile = {
  firstName: string;
  lastName: string;
  position: string;
  company: string;
  description: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  avatar: string;
  model3d: string;
} & SocialProfile;

// Replace the demo values here. All pages and AR elements read from this single object.
export const profile: BusinessProfile = {
  firstName: 'Alex',
  lastName: 'Morgan',
  position: 'Creative Director',
  company: 'NOVA STUDIO',
  description: 'Building digital experiences that connect people, ideas and technology.',
  phone: '+998901234567',
  email: 'hello@example.uz',
  website: 'https://example.uz',
  address: 'Tashkent, Uzbekistan',
  avatar: '', // Optional public image URL. Leave empty to use initials.
  model3d: '', // Optional public .glb/.gltf path, e.g. /models/avatar.glb
  telegram: 'https://t.me/your_username',
  instagram: 'https://instagram.com/your_username',
  facebook: 'https://facebook.com/your_username',
  linkedin: 'https://linkedin.com/in/your_username',
  youtube: 'https://youtube.com/@your_channel',
  whatsapp: 'https://wa.me/998901234567',
};

const demoTarget = 'https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/card-example/card.mind';
const demoImage = 'https://cdn.jsdelivr.net/gh/hiukim/mind-ar-js@1.2.5/examples/image-tracking/assets/card-example/card.png';

export const arConfig = {
  mode: (import.meta.env.VITE_TARGET_MODE || 'demo') as 'demo' | 'custom',
  targetUrl: import.meta.env.VITE_MIND_TARGET_URL || demoTarget,
  demoImageUrl: import.meta.env.VITE_DEMO_TARGET_IMAGE || demoImage,
  customTargetUrl: '/targets/business-card.mind',
};

export const displayName = `${profile.firstName} ${profile.lastName}`;

export function getSocialLinks() {
  return [
    { key: 'telegram', label: 'Telegram', href: profile.telegram },
    { key: 'instagram', label: 'Instagram', href: profile.instagram },
    { key: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
    { key: 'facebook', label: 'Facebook', href: profile.facebook },
    { key: 'youtube', label: 'YouTube', href: profile.youtube },
    { key: 'whatsapp', label: 'WhatsApp', href: profile.whatsapp },
  ].filter((item) => item.href && !item.href.includes('your_username') && !item.href.includes('your_channel'));
}
