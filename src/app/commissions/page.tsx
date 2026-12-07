'use client';

import { useState } from 'react';
import { Upload, FileCheck2, AlertCircle, Hammer } from 'lucide-react';
import { validateUploadFile } from '@/lib/upload-validation';
import { ModelPreviewSlot } from '@/components/ModelPreviewSlot';

export default function CommissionsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Cosplay Prop / Armor',
    material: 'High-Impact PETG (Functional / Wearable)',
    finish: 'Weathered Rust & Oil Wash',
    dimensions: '',
    notes: '',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    const res = validateUploadFile({
      fileName: picked.name,
      sizeBytes: picked.size,
      kind: 'quote',
    });
    if (!res.ok) {
      setFile(null);
      setFileError(res.error);
      return;
    }
    setFileError(null);
    setFile(picked);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-parchment-300 pb-6 space-y-2">
        <span className="guild-stamp">
          <Hammer className="w-3.5 h-3.5" /> Bespoke Forge Commissions
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-iron-900">
          Commission a Custom Piece
        </h1>
        <p className="text-sm sm:text-base text-iron-700 max-w-2xl">
          Have an `.STL`, `.OBJ`, `.3MF`, `.STEP` file—or even a reference photo of a prop, bust, or engineering
          bracket? Send it to our bench for a hand-calculated material &amp; finishing quote.
        </p>
      </div>

      {submitted ? (
        <div className="workshop-card p-8 bg-parchment-50 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-patina-600">
            ✓ Commission Logged on the Bench
          </p>
          <h2 className="font-serif text-2xl font-bold text-iron-900">
            Thank you, {form.name || 'Collector'}.
          </h2>
          <p className="text-sm text-iron-800 leading-relaxed">
            Our workshop lead will review your {file ? `file (${file.name})` : 'specifications'} for{' '}
            <span className="font-semibold">{form.category}</span> in{' '}
            <span className="font-semibold">{form.finish}</span> and reply to{' '}
            <span className="font-mono">{form.email}</span> / WhatsApp within 24 hours with a breakdown of print
            time, sanding, and dispatch.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFile(null);
            }}
            className="workshop-btn-secondary"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6 bg-parchment-50 border border-parchment-300 p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-iron-800 mb-1.5">
                  Your Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aarav Mehta"
                  className="w-full bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm focus:outline-none focus:border-rust-600"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-iron-800 mb-1.5">
                  WhatsApp / Phone *
                </label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm focus:outline-none focus:border-rust-600"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-iron-800 mb-1.5">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="collector@domain.com"
                className="w-full bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm focus:outline-none focus:border-rust-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-iron-800 mb-1.5">
                  Project Type
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-parchment-100 border border-parchment-400 px-3 py-2.5 text-sm focus:outline-none focus:border-rust-600"
                >
                  <option>Cosplay Prop / Armor</option>
                  <option>Collectible Bust / Statue</option>
                  <option>Engineering / Mechanical Bracket</option>
                  <option>Scale Model / Diorama</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-iron-800 mb-1.5">
                  Desired Finish
                </label>
                <select
                  value={form.finish}
                  onChange={(e) => setForm({ ...form, finish: e.target.value })}
                  className="w-full bg-parchment-100 border border-parchment-400 px-3 py-2.5 text-sm focus:outline-none focus:border-rust-600"
                >
                  <option>Weathered Rust &amp; Oil Wash</option>
                  <option>Brushed Gunmetal / Pewter</option>
                  <option>Full Hand-Painted Atelier</option>
                  <option>Sanded &amp; Primed (DIY Paint)</option>
                  <option>Raw Functional Print</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-iron-800 mb-1.5">
                Target Dimensions or Scale Notes
              </label>
              <input
                value={form.dimensions}
                onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                placeholder="e.g. Wearable 58cm head circumference, or 250mm tall"
                className="w-full bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm focus:outline-none focus:border-rust-600"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-iron-800 mb-1.5">
                Craftsmanship &amp; Weathering Notes
              </label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Describe battle damage, mounting holes, deadline, or reference links..."
                className="w-full bg-parchment-100 border border-parchment-400 px-3.5 py-2.5 text-sm focus:outline-none focus:border-rust-600"
              />
            </div>

            <button type="submit" className="workshop-btn-primary w-full">
              Send Commission to the Bench
            </button>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-parchment-50 border-2 border-dashed border-iron-800/40 p-6 text-center space-y-3">
              <Upload className="w-7 h-7 text-rust-600 mx-auto" />
              <div>
                <p className="font-serif text-lg font-bold text-iron-900">Attach 3D Mesh or Reference</p>
                <p className="font-mono text-[11px] text-iron-700 mt-1">
                  STL, OBJ, 3MF, STEP, JPG, PNG, WEBP · Max 50 MB
                </p>
              </div>
              <label className="workshop-btn-secondary cursor-pointer">
                Choose File
                <input
                  type="file"
                  accept=".stl,.obj,.3mf,.step,.stp,.jpg,.jpeg,.png,.webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {file && (
                <p className="font-mono text-xs text-patina-600 flex items-center justify-center gap-1.5 pt-2">
                  <FileCheck2 className="w-4 h-4" /> {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
              {fileError && (
                <p className="font-mono text-xs text-rust-700 flex items-center justify-center gap-1.5 pt-2">
                  <AlertCircle className="w-4 h-4" /> {fileError}
                </p>
              )}
            </div>

            <ModelPreviewSlot title="Uploaded Commission Mesh" />
          </div>
        </form>
      )}
    </div>
  );
}
