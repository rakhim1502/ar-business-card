import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Camera, CameraOff, CircleHelp, ExternalLink, FlipHorizontal, ScanLine, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { arConfig, displayName, getSocialLinks, profile } from '../data/profile';
import { MindARController, targetUrlFromProfile } from '../ar/MindARController';
import { explainCameraError, useCamera } from '../hooks/useCamera';
import ContactButtons from '../components/ContactButtons';
import LoadingScreen from '../components/LoadingScreen';

 type ARState = 'idle' | 'starting' | 'scanning' | 'found' | 'error';

export default function ARExperience() {
  const hostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<MindARController | null>(null);
  const [searchParams] = useSearchParams();
  const initialMode = (searchParams.get('mode') === 'custom' ? 'custom' : arConfig.mode) as 'demo' | 'custom';
  const [mode, setMode] = useState<'demo' | 'custom'>(initialMode);
  const [state, setState] = useState<ARState>('idle');
  const [error, setError] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [cameraSide, setCameraSide] = useState<'back' | 'front'>('back');
  const { secure, supported } = useCamera();
  const targetUrl = useMemo(() => targetUrlFromProfile(mode, arConfig.targetUrl, arConfig.customTargetUrl), [mode]);

  const cleanup = useCallback(() => {
    controllerRef.current?.dispose();
    controllerRef.current = null;
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const startAR = async () => {
    setError('');
    if (!secure) { setState('error'); setError('Kamera ishlashi uchun sayt HTTPS orqali ochilishi kerak. Localhost’da ham sinab ko‘rish mumkin.'); return; }
    if (!supported) { setState('error'); setError('Bu brauzer kamera API’ni qo‘llab-quvvatlamaydi. Android’da Chrome yoki iPhone’da Safari’dan foydalaning.'); return; }
    if (!hostRef.current) return;
    if (mode === 'custom') {
      try {
        const response = await fetch(arConfig.customTargetUrl, { method: 'HEAD' });
        if (!response.ok) throw new Error('custom target missing');
      } catch {
        setState('error');
        setError('Custom target fayli topilmadi. Avval Card / QR sahifasida target PNG yarating, Target Compiler orqali .mind faylni yuklab oling va public/targets/business-card.mind manziliga joylashtiring.');
        return;
      }
    }
    cleanup();
    setState('starting');
    try {
      const controller = new MindARController(hostRef.current, targetUrl, {
        onTargetFound: () => setState('found'),
        onTargetLost: () => setState((current) => current === 'error' ? current : 'scanning'),
      });
      controllerRef.current = controller;
      await controller.start();
      setState((current) => current === 'starting' ? 'scanning' : current);
    } catch (cause) {
      cleanup();
      setState('error');
      setError(explainCameraError(cause));
    }
  };

  const stopAR = () => {
    cleanup();
    setState('idle');
  };

  const switchCamera = async () => {
    try {
      await controllerRef.current?.switchCamera();
      setCameraSide((side) => side === 'back' ? 'front' : 'back');
    } catch (cause) { setError(explainCameraError(cause)); }
  };

  const socialLinks = getSocialLinks();

  return (
    <main className="ar-page">
      <div className="ar-canvas-host" ref={hostRef} />
      <div className="ar-topbar">
        <Link to="/" className="ar-back"><ArrowLeft size={17} /> <span>Exit</span></Link>
        <div className="ar-brand"><span className="brand-mark mini-mark">AR</span><b>AR EXPERIENCE</b></div>
        <button className="ar-help-button" onClick={() => setShowHelp((value) => !value)} aria-label="Help"><CircleHelp size={19} /></button>
      </div>

      {state === 'idle' && <div className="ar-intro-layer"><div className="ar-intro-card"><div className="ar-intro-icon"><ScanLine size={29} /></div><div className="section-kicker">INTERACTIVE WEBAR</div><h1>Meet your <span>digital self.</span></h1><p>Press start, allow camera access, then point your phone at the printed business card.</p><div className="target-mode-picker"><button className={mode === 'demo' ? 'selected' : ''} onClick={() => setMode('demo')}>Demo target</button><button className={mode === 'custom' ? 'selected' : ''} onClick={() => setMode('custom')}>My card</button></div><button className="button-primary ar-start-button" onClick={startAR}><Camera size={18} /> START AR EXPERIENCE</button><div className="ar-secure-note"><ShieldCheck size={14} /> Camera access is requested only after you tap start.</div>{mode === 'demo' && <div className="demo-target-note"><img src={arConfig.demoImageUrl} alt="Official MindAR demo image target" /><span>For demo mode, point at this exact sample image on another screen or a printout.</span></div>}{mode === 'custom' && <Link className="ar-compiler-link" to="/target-compiler">Need a .mind target? Compile your card <ExternalLink size={13} /></Link>}</div></div>}

      {state === 'starting' && <div className="ar-loading-layer"><LoadingScreen label="Starting camera and image tracking" /></div>}

      {(state === 'scanning' || state === 'found') && <>
        <div className={`ar-scan-status ${state === 'found' ? 'is-found' : ''}`}>
          <span className="scan-status-icon">{state === 'found' ? <Sparkles size={16} /> : <ScanLine size={16} />}</span>
          <div><b>{state === 'found' ? 'Business card detected' : 'Looking for your business card'}</b><small>{state === 'found' ? 'Hologram is anchored to the printed card.' : 'Move the camera slowly over the full card.'}</small></div>
        </div>
        <div className="ar-reticle"><span/><span/><span/><span/></div>
        <div className="ar-controls"><button onClick={switchCamera}><FlipHorizontal size={17} /> <span>{cameraSide === 'back' ? 'Front camera' : 'Back camera'}</span></button><button className="stop-control" onClick={stopAR}><CameraOff size={17} /> <span>Stop AR</span></button></div>
      </>}

      {state === 'found' && <div className="ar-interactive-panel">
        <div className="ar-panel-head"><div><span className="section-kicker">PROFILE DETECTED</span><strong>{displayName}</strong><small>{profile.position} · {profile.company}</small></div><button onClick={() => setState('scanning')} aria-label="Hide profile panel"><X size={17} /></button></div>
        <ContactButtons compact />
        <div className="ar-social-row">{socialLinks.map((item) => <a key={item.key} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>)}</div>
      </div>}

      {state === 'error' && <div className="ar-error-layer"><div className="ar-error-card"><CameraOff size={28} /><h2>Camera unavailable</h2><p>{error}</p><button className="button-primary" onClick={() => setState('idle')}>Try again</button><Link to="/profile" className="button-outline">Open profile instead</Link></div></div>}

      {showHelp && <div className="ar-help-popover"><button className="help-close" onClick={() => setShowHelp(false)}><X size={15} /></button><h3>How to scan</h3><ol><li>Use the rear camera and bright, even light.</li><li>Keep the whole printed card in frame.</li><li>Avoid glare and move slowly until tracking locks.</li><li>Keep the design identical to the compiled target.</li></ol><Link to="/target-compiler">Target setup guide ↗</Link></div>}

      {state === 'idle' && <Link to="/profile" className="ar-profile-fallback">View profile without AR <ExternalLink size={14} /></Link>}
    </main>
  );
}
