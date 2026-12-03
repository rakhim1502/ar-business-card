import { Aperture } from 'lucide-react';

export default function LoadingScreen({ label = 'Preparing your AR experience' }: { label?: string }) {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-orbit"><Aperture size={27} /></div>
      <strong>{label}</strong>
      <span>Initialising image tracking and camera</span>
    </div>
  );
}
