import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Download, Link2, RefreshCw } from 'lucide-react';

export default function QRGenerator() {
  const defaultUrl = useMemo(() => `${window.location.origin}/ar`, []);
  const [url, setUrl] = useState(defaultUrl);
  const [dataUrl, setDataUrl] = useState('');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      QRCode.toDataURL(url, { width: 640, margin: 2, errorCorrectionLevel: 'H', color: { dark: '#071020', light: '#ffffff' } }),
      QRCode.toString(url, { type: 'svg', width: 640, margin: 2, errorCorrectionLevel: 'H', color: { dark: '#071020', light: '#ffffff' } }),
    ]).then(([png, vector]) => {
      if (active) { setDataUrl(png); setSvg(vector); setError(''); }
    }).catch(() => { if (active) setError('QR kod yaratilmadi. URL manzilini tekshiring.'); });
    return () => { active = false; };
  }, [url]);

  const download = (content: string, fileName: string, type: string) => {
    const link = document.createElement('a');
    link.href = type === 'image/png' && content.startsWith('data:')
      ? content
      : URL.createObjectURL(new Blob([content], { type }));
    link.download = fileName;
    link.click();
    if (!content.startsWith('data:')) window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  const copyUrl = async () => {
    try { await navigator.clipboard.writeText(url); setError('Havola nusxalandi.'); }
    catch { setError('Nusxalash uchun havolani belgilang.'); }
  };

  return (
    <div className="qr-generator-card">
      <div className="qr-editor">
        <div className="section-kicker">QR CODE GENERATOR</div>
        <h2>One scan. <span>Infinite possibilities.</span></h2>
        <p>QR kod web ilovani ochadi. Keyingi bosqichda kamera QR’ni emas, bosma tashrif qog‘ozining to‘liq dizaynini taniydi.</p>
        <label className="field-label" htmlFor="qr-url">Destination URL</label>
        <div className="url-input-wrap"><Link2 size={17} /><input id="qr-url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://your-domain.com/ar" /></div>
        <div className="qr-options">
          <button className="button-secondary" onClick={() => setUrl(defaultUrl)}><RefreshCw size={15} /> Reset URL</button>
          <button className="button-secondary" onClick={copyUrl}><Copy size={15} /> Copy URL</button>
        </div>
        {error && <div className="inline-note">{error}</div>}
        <div className="qr-downloads">
          <button className="button-primary small" disabled={!dataUrl} onClick={() => download(dataUrl, 'ar-business-card-qr.png', 'image/png')}><Download size={16} /> PNG</button>
          <button className="button-outline small" disabled={!svg} onClick={() => download(svg, 'ar-business-card-qr.svg', 'image/svg+xml')}><Download size={16} /> SVG</button>
        </div>
        <div className="qr-spec">High correction level · Print-ready · White background</div>
      </div>
      <div className="qr-preview-shell">
        <div className="qr-preview">
          {dataUrl ? <img src={dataUrl} alt="QR code linking to the AR experience" /> : <div className="qr-skeleton" />}
        </div>
        <div className="qr-brandline"><span className="brand-mark mini-mark">AR</span><span>AR BUSINESS CARD</span></div>
        <div className="qr-scan-caption">SCAN TO OPEN YOUR AR EXPERIENCE</div>
      </div>
    </div>
  );
}
