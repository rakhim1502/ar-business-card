import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { toPng, toSvg } from 'html-to-image';
import { Download, Printer } from 'lucide-react';
import { profile } from '../data/profile';
import SocialLinks from './SocialLinks';

export default function BusinessCardDesigner() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [qr, setQr] = useState('');
  const [busy, setBusy] = useState(false);
  const targetUrl = useMemo(() => `${window.location.origin}/ar`, []);

  useEffect(() => {
    QRCode.toDataURL(targetUrl, { width: 360, margin: 1, errorCorrectionLevel: 'H', color: { dark: '#071020', light: '#ffffff' } })
      .then(setQr).catch(() => setQr(''));
  }, [targetUrl]);

  const exportFile = async (kind: 'png' | 'svg') => {
    if (!cardRef.current) return;
    setBusy(true);
    try {
      const data = kind === 'png'
        ? await toPng(cardRef.current, { pixelRatio: 3, backgroundColor: '#071326', cacheBust: true })
        : await toSvg(cardRef.current, { cacheBust: true });
      const link = document.createElement('a');
      link.download = `ar-business-card-target.${kind}`;
      link.href = data;
      link.click();
    } catch (error) {
      console.error('Card export failed', error);
      window.alert('Kartani eksport qilishda xatolik yuz berdi. Qayta urinib ko‘ring.');
    } finally { setBusy(false); }
  };

  return (
    <section className="card-designer-section">
      <div className="section-heading-row">
        <div><div className="section-kicker">PRINT DESIGN / IMAGE TARGET</div><h2>Your physical card, <span>AR-ready.</span></h2><p>Shu maket QR kodni ham, AR image target uchun ishlatiladigan butun dizaynni ham o‘z ichiga oladi.</p></div>
        <div className="designer-actions"><button className="button-outline small" disabled={busy} onClick={() => exportFile('svg')}><Download size={15} /> SVG</button><button className="button-primary small" disabled={busy} onClick={() => exportFile('png')}><Download size={15} /> {busy ? 'Preparing…' : 'PNG TARGET'}</button><button className="button-secondary small" onClick={() => window.print()}><Printer size={15} /> Print</button></div>
      </div>
      <div className="card-stage">
        <div className="business-card-art" ref={cardRef}>
          <div className="card-grid-pattern" />
          <div className="card-light-orb orb-a" /><div className="card-light-orb orb-b" />
          <div className="bc-top"><span className="bc-logo"><span className="bc-logo-mark">N</span> {profile.company}</span><span className="bc-edition">DIGITAL IDENTITY / 01</span></div>
          <div className="bc-content">
            <div className="bc-left">
              <div className="bc-tag"><i /> CREATIVE / TECHNOLOGY</div>
              <div className="bc-name">{profile.firstName}<br /><strong>{profile.lastName}</strong></div>
              <div className="bc-position">{profile.position}</div>
              <div className="bc-description">{profile.description}</div>
              <div className="bc-contact-lines"><span>{profile.phone}</span><span>{profile.email}</span><span>{profile.website.replace(/^https?:\/\//, '')}</span></div>
            </div>
            <div className="bc-right">
              <div className="bc-qr-frame">{qr && <img src={qr} alt="AR experience QR code" />}</div>
              <span className="bc-qr-label">SCAN TO EXPERIENCE AR</span>
              <span className="bc-qr-caption">AR BUSINESS CARD</span>
            </div>
          </div>
          <div className="bc-bottom"><span>{profile.address}</span><span>IDENTITY, REIMAGINED <b>✦</b></span></div>
        </div>
        <div className="target-tip"><span className="tip-icon">◎</span><div><strong>Important for image tracking</strong><p>Chop etishda ranglar, QR, matnlar va bezaklarning joylashuvini o‘zgartirmang. Aynan shu PNG’ni MindAR target compiler’ga yuklang va bosmada ham shu dizaynni saqlang.</p></div></div>
      </div>
      <div className="card-print-social"><span>PROFILE DATA IS SHARED ACROSS EVERY VIEW</span><SocialLinks /></div>
    </section>
  );
}
