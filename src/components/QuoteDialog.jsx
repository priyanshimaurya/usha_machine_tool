import React, { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, Send, MessageCircle } from 'lucide-react';
import { MACHINES, COMPANY } from '../data/companyData';

export default function QuoteDialog({ open, onClose, initialMachine = '' }) {
  const dialogRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    machine: initialMachine || 'General Inquiry',
    speed: '',
    message: ''
  });

  useEffect(() => {
    setForm((prev) => ({ ...prev, machine: initialMachine || prev.machine || 'General Inquiry' }));
  }, [initialMachine, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setSubmitted(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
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

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Usha Machine Tools,\nName: ${form.name || '-'}\nCompany: ${form.company || '-'}\nMachine: ${form.machine}\nTarget Speed: ${form.speed || '-'}\nPhone: ${form.phone || '-'}\nRequirement: ${form.message || '-'}`
  );

  return (
    <dialog
      ref={dialogRef}
      className="umt-dialog"
      aria-labelledby="quote-dialog-title"
      closedby="any"
      onClose={handleClose}
    >
      <div className="dialog-header">
        <div>
          <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>Direct Factory Desk</div>
          <h1 id="quote-dialog-title" className="dialog-title">Request a Custom Quote</h1>
        </div>
        <button type="button" className="dialog-close" aria-label="Close quote form" onClick={() => dialogRef.current?.close()}>
          <X size={20} />
        </button>
      </div>

      <div className="dialog-body">
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
            <CheckCircle2 size={54} color="#16a34a" style={{ margin: '0 auto 1rem' }} />
            <h2 className="display-font" style={{ fontSize: '2rem', margin: '0 0 0.5rem', textTransform: 'uppercase' }}>
              Inquiry Received
            </h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '42ch', margin: '0 auto 1.5rem' }}>
              Thank you, <strong>{form.name}</strong>. Your inquiry for <strong>{form.machine}</strong> is ready. For the fastest engineering response, forward it directly via WhatsApp below.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={`https://wa.me/918380096690?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ background: '#16a34a', color: '#fff' }}
              >
                <MessageCircle size={18} /> Send via WhatsApp
              </a>
              <button type="button" className="btn btn-outline" onClick={() => dialogRef.current?.close()}>
                Done
              </button>
            </div>
          </div>
        ) : ( 
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="q-name">Full Name *</label>
                <input
                  id="q-name"
                  required
                  autoFocus
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Rajesh Sharma"
                />
              </div>
              <div className="form-field">
                <label htmlFor="q-company">Company Name *</label>
                <input
                  id="q-company"  
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="e.g., ABC Beverages Pvt. Ltd."
                />
              </div>
              <div className="form-field">
                <label htmlFor="q-email">Work Email *</label>
                <input
                  id="q-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                />
              </div>
              <div className="form-field">
                <label htmlFor="q-phone">Phone / WhatsApp *</label>
                <input
                  id="q-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                />
              </div>
              <div className="form-field">
                <label htmlFor="q-machine">Machine / Solution</label>
                <select
                  id="q-machine"
                  value={form.machine}
                  onChange={(e) => setForm({ ...form, machine: e.target.value })}
                >
                  <option value="General Inquiry">General Packaging Inquiry</option>
                  {MACHINES.map((m) => (
                    <option key={m.id} value={m.model}>
                      {m.model} — {m.categoryLabel}
                    </option>
                  ))}
                  <option value="Conveyor Solutions">Conveyor Solutions</option>
                  <option value="After-Sales / Spare Parts">After-Sales / Retrofits / Spares</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="q-speed">Target Output (BPM / PPM / TPM)</label>
                <input
                  id="q-speed"
                  value={form.speed}
                  onChange={(e) => setForm({ ...form, speed: e.target.value })}
                  placeholder="e.g., 200 BPM"
                />
              </div>
              <div className="form-field full">
                <label htmlFor="q-msg">Container / Application Details</label>
                <textarea
                  id="q-msg"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share bottle volume, shape, sachet dimensions, or soap bar specs..."
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.35rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline" onClick={() => dialogRef.current?.close()}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Send size={16} /> Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
