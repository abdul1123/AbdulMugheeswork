import React, { useState } from 'react';
import { X, Upload, Check, Sparkles, Send, FileText, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { QuoteRequest } from '../types';

interface LogoQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogoQuoteModal: React.FC<LogoQuoteModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [form, setForm] = useState<QuoteRequest>({
    fullName: '',
    email: '',
    phone: '',
    city: 'Melbourne, VIC',
    businessName: '',
    signType: 'logo-design',
    approxWidth: '100cm (Standard)',
    usage: 'indoor',
    notes: '',
    fileName: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setForm(prev => ({ ...prev, fileName: e.dataTransfer.files[0].name }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm(prev => ({ ...prev, fileName: e.target.files[0].name }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8 animate-fadeIn">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Upload Artwork & Get Free 2hr Mockup</h3>
              <p className="text-xs text-slate-400">Custom business logos, 3D acrylic signage & custom illustrations</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 animate-bounce">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-black text-white">Mockup Request Received!</h4>
            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Thanks <strong>{form.fullName || 'there'}</strong>! Our Melbourne design studio has received your artwork. We’ll email your free 3D digital mockup, exact dimensions, and AUD price breakdown within <strong>2 to 4 business hours</strong>.
            </p>
            <div className="pt-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase tracking-wider"
              >
                Back to Website
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Drag & Drop File Upload */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                1. Upload Logo / Vector / Sketch (AI, SVG, PNG, JPG, PDF)
              </label>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer ${
                  dragActive ? 'border-pink-500 bg-pink-500/10' : 'border-slate-700 bg-slate-950/60 hover:border-slate-600'
                }`}
              >
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.svg,.ai,.eps,.pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  id="logo-file-input"
                />
                <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                  <div className="p-3 rounded-full bg-slate-900 border border-slate-800 text-pink-400">
                    <Upload className="w-6 h-6" />
                  </div>
                  {form.fileName ? (
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
                      <FileText className="w-4 h-4" />
                      <span>{form.fileName}</span>
                    </div>
                  ) : (
                    <>
                      <div className="text-sm font-semibold text-white">
                        Click or drag & drop your design file here
                      </div>
                      <p className="text-xs text-slate-400">
                        Supports AI, SVG, PNG, JPG, PDF up to 25MB
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Sign Type & Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Sign Category</label>
                <select
                  value={form.signType}
                  onChange={(e) => setForm({ ...form, signType: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-pink-500"
                >
                  <option value="logo-design">LED Neon Logo Sign</option>
                  <option value="3d-acrylic">3D Laser-Cut Acrylic Sign</option>
                  <option value="channel-letter">Frontlit/Backlit Channel Letters</option>
                  <option value="lightbox">Under-Awning / Blade Lightbox</option>
                  <option value="custom-text">Custom Text / Calligraphy</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Approximate Width</label>
                <select
                  value={form.approxWidth}
                  onChange={(e) => setForm({ ...form, approxWidth: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-pink-500"
                >
                  <option value="60cm (Compact)">60cm (Compact)</option>
                  <option value="100cm (Standard)">100cm (Standard Office)</option>
                  <option value="150cm (Large Shopfront)">150cm (Large Shopfront)</option>
                  <option value="200cm+ (Mega Statement)">200cm+ (Mega Statement)</option>
                  <option value="Unsure (Recommend best)">Unsure (Recommend best)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Installation Place</label>
                <select
                  value={form.usage}
                  onChange={(e) => setForm({ ...form, usage: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-pink-500"
                >
                  <option value="indoor">Indoor (Shop / Office / Home)</option>
                  <option value="outdoor">Outdoor Waterproof (IP67)</option>
                </select>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mitchell Clarke"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-pink-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Email Address (For Mockup) *</label>
                <input
                  type="email"
                  required
                  placeholder="mitchell@company.com.au"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-pink-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Phone Number (SMS Proof) *</label>
                <input
                  type="tel"
                  required
                  placeholder="0400 000 000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-pink-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">City / Delivery State</label>
                <input
                  type="text"
                  placeholder="e.g. Melbourne, Sydney, Brisbane"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-pink-500"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Additional Project Details or Brand Colors</label>
              <textarea
                rows={2}
                placeholder="Specify preferred LED colors, acrylic backing style, or event date..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-pink-500"
              />
            </div>

            {/* Trust footer & Submit */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-pink-400" /> Free 2hr Turnaround
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> No Obligation
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-all flex items-center justify-center gap-2"
                id="quote-submit-btn"
              >
                {isSubmitting ? (
                  <span>Generating Request...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Get Free 3D Mockup & Quote</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
