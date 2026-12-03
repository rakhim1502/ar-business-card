import { useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, FileImage, Upload, Download, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TargetCompiler() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const compile = async (file?: File) => {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      setError('PNG, JPG yoki WebP rasm tanlang.');
      return;
    }
    setFileName(file.name);
    setError(''); setMessage(''); setProgress(0); setBusy(true);
    let imageObjectUrl = '';
    let downloadObjectUrl = '';
    try {
      // The official MindAR browser compiler source is published with the npm package.
      const { Compiler } = await import('mind-ar/src/image-target/compiler.js');
      const image = new Image();
      imageObjectUrl = URL.createObjectURL(file);
      image.src = imageObjectUrl;
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error('Rasmni o‘qib bo‘lmadi.'));
      });
      const compiler = new Compiler();
      await compiler.compileImageTargets([image], (value) => setProgress(Math.round(value)));
      const buffer = await compiler.exportData();
      const bytes = buffer instanceof Uint8Array ? buffer.slice().buffer as ArrayBuffer : buffer;
      const blob = new Blob([bytes], { type: 'application/octet-stream' });
      downloadObjectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadObjectUrl;
      link.download = 'business-card.mind';
      link.click();
      setProgress(100);
      setMessage('Target tayyor. Yuklangan business-card.mind faylini public/targets/ papkasiga joylashtiring.');
    } catch (cause) {
      const text = cause instanceof Error ? cause.message : 'Target kompilyatsiya qilinmadi.';
      setError(text);
    } finally {
      if (imageObjectUrl) URL.revokeObjectURL(imageObjectUrl);
      if (downloadObjectUrl) window.setTimeout(() => URL.revokeObjectURL(downloadObjectUrl), 1500);
      setBusy(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="container compiler-page">
        <Link to="/qr" className="back-link"><ArrowLeft size={16} /> Back to QR & card</Link>
        <div className="section-kicker">MINDAR IMAGE TARGET TOOL</div>
        <h1>Compile your <span>printed card.</span></h1>
        <p className="page-lead">Upload the final PNG/JPG that will be printed. MindAR converts its visual features into a <code>.mind</code> tracking file.</p>
        <div className="compiler-panel">
          <div className="compiler-icon"><Cpu size={27} /></div>
          <h2>Image target compiler</h2>
          <p>Use the exact business-card image. Avoid glare, tiny text, flat empty areas and design changes after compilation.</p>
          <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(event) => compile(event.target.files?.[0])} />
          <button className="upload-zone" onClick={() => inputRef.current?.click()} disabled={busy}>
            <FileImage size={28} />
            <strong>{fileName || 'Choose your final business-card image'}</strong>
            <span>PNG / JPG / WebP · preferably 1200px wide or more</span>
            <em><Upload size={15} /> Browse file</em>
          </button>
          {busy && <div className="compiler-progress"><div className="progress-label"><span>Extracting image features</span><b>{progress}%</b></div><div className="progress-track"><i style={{ width: `${progress}%` }} /></div></div>}
          {message && <div className="compiler-success"><CheckCircle2 size={19} /><span>{message}</span></div>}
          {error && <div className="compiler-error">{error}</div>}
          <button className="button-primary compiler-run" onClick={() => inputRef.current?.click()} disabled={busy}><Download size={16} /> {busy ? 'Compiling…' : 'SELECT IMAGE & COMPILE'}</button>
        </div>
        <div className="compiler-steps">
          <div><b>01</b><strong>Export the target</strong><p>Download the card preview as PNG from the QR & Card page.</p></div>
          <div><b>02</b><strong>Compile the image</strong><p>Choose the same PNG here and save the generated <code>business-card.mind</code>.</p></div>
          <div><b>03</b><strong>Place and switch</strong><p>Copy it to <code>public/targets/</code>, then set <code>VITE_TARGET_MODE=custom</code> and rebuild.</p></div>
        </div>
      </div>
    </main>
  );
}
