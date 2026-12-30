import React, { useEffect, useRef, useState } from 'react';
import { X, Download, RotateCw } from 'lucide-react';

export default function LayoutLightbox({ src, title, onClose }) {
  const ref = useRef(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    setRotation(0);
    const d = ref.current;
    if (!d) return;
    if (src && !d.open) d.showModal();
    if (!src && d.open) d.close();
  }, [src]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e) => { pressedOutside = isOutside(e); };
    const onUp = (e) => { if (pressedOutside && isOutside(e)) dialog.close(); };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="umt-dialog wide"
      aria-labelledby="layout-lightbox-title"
      closedby="any"
      onClose={onClose}
    >
      <div className="dialog-header">
        <h1 id="layout-lightbox-title" className="dialog-title">{title || 'CAD Layout Drawing'}</h1>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setRotation((r) => (r + 90) % 360)}
            title="Rotate drawing 90 degrees"
          >
            <RotateCw size={15} /> Rotate
          </button>
          {src && (
            <a href={src} download className="btn btn-outline btn-sm">
              <Download size={15} /> Save Image
            </a>
          )}
          <button type="button" className="dialog-close" aria-label="Close layout drawing" onClick={() => ref.current?.close()}>
            <X size={20} />
          </button>
        </div>
      </div>
      <div
        className="dialog-body"
        style={{
          background: '#f8fafc',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '62vh',
          overflow: 'auto'
        }}
      >
        {src && (
          <img
            src={src}
            alt={title}
            style={{
              maxWidth: rotation % 180 === 0 ? '100%' : '72vh',
              maxHeight: rotation % 180 === 0 ? '74vh' : '90vw',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              transform: `rotate(${rotation}deg)`,
              transition: 'transform 0.22s ease',
              borderRadius: 8,
              border: '1px solid var(--color-border)',
              background: '#fff'
            }}
          />
        )}
      </div>
    </dialog>
  );
}
