import { useMemo } from 'react';

export function useCamera() {
  return useMemo(() => {
    const secure = window.isSecureContext || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const supported = typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;
    return { secure, supported };
  }, []);
}

export function explainCameraError(error: unknown): string {
  const err = error as { name?: string; message?: string };
  switch (err?.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
      return 'Kamera ruxsati berilmadi. Brauzer sozlamalaridan Camera ruxsatini yoqing va qayta urinib ko‘ring.';
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return 'Qurilmada kamera topilmadi. Profil sahifasini oddiy rejimda ochishingiz mumkin.';
    case 'NotReadableError':
    case 'TrackStartError':
      return 'Kamera boshqa ilova tomonidan ishlatilayotgan bo‘lishi mumkin. Boshqa kamera ilovalarini yoping.';
    case 'SecurityError':
      return 'Kamera uchun HTTPS talab qilinadi. Saytni HTTPS orqali oching yoki localhost’da sinang.';
    default:
      return err?.message || 'AR ishga tushmadi. Brauzer kameraga ruxsat berganini tekshiring.';
  }
}
