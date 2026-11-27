import React, { useState } from 'react';
import { BIO } from '../data/bio';
import { Send, Mail, MapPin, CheckCircle, Copy, Phone } from 'lucide-react';
import { letterpressAudio } from '../utils/audio';

// Custom inline SVG icons for GitHub & LinkedIn for zero-dependency reliability
const GitHubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [sentMessage, setSentMessage] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(BIO.email);
    setCopiedEmail(true);
    letterpressAudio.playMechanicalClick();
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(BIO.phone.replace(/[^0-9]/g, ''));
    setCopiedPhone(true);
    letterpressAudio.playMechanicalClick();
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    letterpressAudio.playStampImpression();
    setSentMessage(true);
    setTimeout(() => {
      setSentMessage(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact-section" className="py-24 bg-paper relative border-t border-paper-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-paper-light rounded-xl border-paper-double shadow-2xl p-8 sm:p-12 overflow-hidden">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3 py-1 bg-cobalt text-paper-light font-mono text-xs uppercase tracking-widest font-bold rounded">
              Telegram Dispatch Office
            </span>
            <h2 className="font-serif font-black text-3xl sm:text-4xl text-iron mt-4 mb-2">
              Dispatch a Message to Subhash Kumar
            </h2>
            <p className="font-serif italic text-iron-light text-base sm:text-lg">
              Open for full-time full-stack engineering roles, high-concurrency systems design, and open-source collaborations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Direct Contact Card */}
            <div className="md:col-span-5 bg-paper p-6 rounded-lg border border-paper-border space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-cobalt font-bold">
                Direct Telegraph Channels
              </div>

              {/* Email */}
              <div className="flex items-start gap-3 text-sm">
                <Mail className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-mono text-iron-light uppercase">Email</div>
                  <div className="font-mono font-bold text-iron break-all">{BIO.email}</div>
                  <button
                    onClick={handleCopyEmail}
                    className="mt-1 text-xs font-mono text-cobalt flex items-center gap-1 hover:underline"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedEmail ? 'Copied Email!' : 'Copy Address'}</span>
                  </button>
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-3 text-sm pt-3 border-t border-paper-border">
                <Phone className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-mono text-iron-light uppercase">Direct Contact</div>
                  <div className="font-mono font-bold text-iron">{BIO.phone}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <a
                      href={`tel:${BIO.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-xs font-mono text-cobalt hover:underline"
                    >
                      Call
                    </a>
                    <span className="text-iron-light text-xs">•</span>
                    <a
                      href={`https://wa.me/${BIO.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-emerald-700 hover:underline"
                    >
                      WhatsApp
                    </a>
                    <span className="text-iron-light text-xs">•</span>
                    <button
                      onClick={handleCopyPhone}
                      className="text-xs font-mono text-iron-light hover:text-iron flex items-center gap-0.5"
                    >
                      <Copy className="w-2.5 h-2.5" />
                      <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3 text-sm pt-3 border-t border-paper-border">
                <MapPin className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-mono text-iron-light uppercase">Location</div>
                  <div className="font-sans font-medium text-iron">{BIO.location}</div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-paper-border flex gap-2">
                <a
                  href={BIO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-paper-warm border border-paper-border hover:bg-paper-light rounded text-xs font-mono font-bold text-iron flex items-center justify-center gap-1.5 transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={BIO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 bg-cobalt hover:bg-cobalt-deep text-paper-light rounded text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Quick Dispatch Form */}
            <div className="md:col-span-7">
              {sentMessage ? (
                <div className="p-8 text-center bg-emerald-50 border border-emerald-300 rounded-lg space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-emerald-950">
                    Dispatch Imprinted & Transmitted!
                  </h3>
                  <p className="font-mono text-xs text-emerald-800">
                    Thank you for reaching out. Subhash Kumar will review your message shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider font-bold text-iron mb-1">
                      Sender Identification (Name)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Engineering Lead / Recruiter"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-paper border border-paper-border rounded text-sm font-sans focus:outline-none focus:ring-2 focus:ring-cobalt"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider font-bold text-iron mb-1">
                      Return Dispatch (Email Address)
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="team@engineering.org"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-paper border border-paper-border rounded text-sm font-sans focus:outline-none focus:ring-2 focus:ring-cobalt"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider font-bold text-iron mb-1">
                      Message / Project Scope
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Discussing full-stack opportunities, architecture consulting, or engineering collaboration..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 bg-paper border border-paper-border rounded text-sm font-sans focus:outline-none focus:ring-2 focus:ring-cobalt"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-iron text-paper-light hover:bg-cobalt border border-iron-brass font-mono text-xs uppercase font-bold tracking-widest rounded-md shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Transmit Letterpress Dispatch</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
