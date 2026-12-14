import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, PhoneCall, X } from 'lucide-react';
import {
  AGENCY_CONTACT,
  CONSULTATION_SERVICE_OPTIONS,
  PREFERRED_TIME_OPTIONS,
} from '../data/careData';

interface ConsultationModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

interface FormState {
  name: string;
  phone: string;
  service: string;
  preferredTime: string;
  notes: string;
}

export function ConsultationModal({
  isOpen,
  initialService,
  onClose,
}: ConsultationModalProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: initialService || CONSULTATION_SERVICE_OPTIONS[0],
    preferredTime: PREFERRED_TIME_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: '',
        phone: '',
        service: initialService || CONSULTATION_SERVICE_OPTIONS[0],
        preferredTime: PREFERRED_TIME_OPTIONS[0],
        notes: '',
      });
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const validate = () => {
    const nextErrors: { name?: string; phone?: string } = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B2A4A]/55 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg rounded-2xl bg-white border border-[#C5A059]/35 shadow-2xl overflow-hidden my-auto"
          >
            {/* Subtle warm champagne top accent header */}
            <div className="bg-[#FBF4E8] border-b border-[#C5A059]/25 px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#8C6A2B]">
                  Complimentary Family Care Consultation
                </p>
                <h2
                  id="consultation-modal-title"
                  className="font-serif text-2xl sm:text-[26px] font-semibold text-[#1B2A4A] mt-1 leading-snug"
                >
                  {submitted ? 'Consultation Requested' : 'Book Your Free Consultation'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close consultation modal"
                className="w-10 h-10 -mr-2 -mt-1 rounded-lg flex items-center justify-center text-[#1B2A4A]/70 hover:text-[#1B2A4A] hover:bg-[#F7E7CE]/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 sm:px-8 py-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#FBF4E8] border border-[#C5A059]/40 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-[#8C6A2B]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#1B2A4A]">
                      Thank you, {form.name.trim()}.
                    </h3>
                    <p className="text-[15px] text-[#1B2A4A]/80 mt-1.5 leading-relaxed">
                      Our senior care coordinator has received your inquiry and will reach out
                      during your preferred window.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#FBF4E8]/70 border border-[#C5A059]/25 p-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#1B2A4A]/65">Selected Service</span>
                    <span className="font-semibold text-[#1B2A4A] text-right">{form.service}</span>
                  </div>
                  <div className="h-px bg-[#1B2A4A]/10" />
                  <div className="flex justify-between gap-4">
                    <span className="text-[#1B2A4A]/65">Callback Number</span>
                    <span className="font-semibold text-[#1B2A4A] tabular-nums">{form.phone}</span>
                  </div>
                  <div className="h-px bg-[#1B2A4A]/10" />
                  <div className="flex justify-between gap-4">
                    <span className="text-[#1B2A4A]/65">Preferred Time</span>
                    <span className="font-semibold text-[#1B2A4A] text-right">
                      {form.preferredTime}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-[#1B2A4A]/20 text-sm font-medium text-[#1B2A4A] hover:bg-[#FBF4E8] transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#1B2A4A] text-white text-sm font-semibold hover:bg-[#131E36] transition-colors cursor-pointer"
                  >
                    Return to Page
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="px-6 sm:px-8 py-6 space-y-4">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-sm font-semibold text-[#1B2A4A] mb-1.5"
                  >
                    Full Name <span className="text-[#8C6A2B]">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g., Margaret Henderson"
                    className={`w-full px-4 py-3 rounded-lg border text-base text-[#1B2A4A] placeholder:text-[#1B2A4A]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-colors ${
                      errors.name ? 'border-red-600' : 'border-[#1B2A4A]/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-700 font-medium mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="consult-phone"
                    className="block text-sm font-semibold text-[#1B2A4A] mb-1.5"
                  >
                    Phone Number <span className="text-[#8C6A2B]">*</span>
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="(587) 555-0192"
                    className={`w-full px-4 py-3 rounded-lg border text-base text-[#1B2A4A] placeholder:text-[#1B2A4A]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-colors ${
                      errors.phone ? 'border-red-600' : 'border-[#1B2A4A]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700 font-medium mt-1.5">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="consult-service"
                    className="block text-sm font-semibold text-[#1B2A4A] mb-1.5"
                  >
                    Care Service Needed
                  </label>
                  <select
                    id="consult-service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-[#1B2A4A]/20 text-base text-[#1B2A4A] bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-colors"
                  >
                    {CONSULTATION_SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consult-time"
                    className="block text-sm font-semibold text-[#1B2A4A] mb-1.5"
                  >
                    Preferred Callback Time
                  </label>
                  <select
                    id="consult-time"
                    value={form.preferredTime}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-lg border border-[#1B2A4A]/20 text-base text-[#1B2A4A] bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-colors"
                  >
                    {PREFERRED_TIME_OPTIONS.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consult-notes"
                    className="block text-sm font-semibold text-[#1B2A4A] mb-1.5"
                  >
                    Brief Notes <span className="font-normal text-[#1B2A4A]/60">(Optional)</span>
                  </label>
                  <textarea
                    id="consult-notes"
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Share any helpful details about your loved one's routine or schedule."
                    className="w-full px-4 py-2.5 rounded-lg border border-[#1B2A4A]/20 text-base text-[#1B2A4A] placeholder:text-[#1B2A4A]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <a
                    href={AGENCY_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1B2A4A]/80 hover:text-[#1B2A4A] transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-[#8C6A2B]" aria-hidden="true" />
                    <span>Or call {AGENCY_CONTACT.phoneDisplay}</span>
                  </a>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#1B2A4A] hover:bg-[#131E36] text-white text-sm font-semibold transition-colors cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                  >
                    Request Free Consultation
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
