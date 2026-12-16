import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Check,
  Copy,
  GitBranch,
  Layers,
  ExternalLink,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export default function ContactSection({ darkMode, cardSurface, mutedText, formData, setFormData }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const { profile } = PORTFOLIO_DATA;

  const handleCopy = async (text, fieldKey) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
    } catch (err) {
      console.warn('Clipboard copy fallback triggered:', err);
    } finally {
      setCopiedField(fieldKey);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }
    if (!isValidEmail) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              <Mail className="w-4 h-4" />
              <span>Connect &amp; Collaborate</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Let’s Build or Train Together
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
              Whether you are hiring for Principal/Lead Full-Stack Engineering, seeking cloud architecture
              consulting, or looking for structured triathlon &amp; marathon coaching, feel free to reach out
              directly.
            </p>
          </div>

          <div className="space-y-3.5">
            <div className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${cardSurface}`}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className={`text-xs font-medium ${mutedText}`}>Email Address</div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-semibold text-sm sm:text-base truncate block hover:text-cyan-400"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'email')}
                aria-label="Copy email address"
                className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                    : 'bg-slate-100 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${cardSurface}`}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className={`text-xs font-medium ${mutedText}`}>Phone / WhatsApp</div>
                  <a
                    href="https://wa.me/9945318412"
                    className="font-semibold text-sm sm:text-base block hover:text-emerald-400"
                  >
                    WhatsApp Me
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.phone, 'phone')}
                aria-label="Copy phone number"
                className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                    : 'bg-slate-100 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${cardSurface}`}
              >
                <div className="flex items-center gap-2.5">
                  <GitBranch className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="font-bold text-sm">GitHub</div>
                    <div className={`text-xs ${mutedText}`}>monk151947</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 opacity-60" />
              </a>

              <a
                href={profile.stackoverflow}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${cardSurface}`}
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-amber-400" />
                  <div>
                    <div className="font-bold text-sm">StackOverflow</div>
                    <div className={`text-xs ${mutedText}`}>Community</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className={`p-6 sm:p-8 rounded-3xl border ${cardSurface}`}>
            {formSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold">Message Ready &amp; Logged!</h3>
                <p className={`text-sm sm:text-base max-w-md mx-auto ${mutedText}`}>
                  Thank you, <span className="font-semibold text-cyan-400">{formData.name}</span>. Your
                  inquiry regarding <span className="font-semibold">{formData.topic}</span> has been
                  recorded. You can also launch your email client directly below.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      `[${formData.topic}] Inquiry from ${formData.name}`
                    )}&body=${encodeURIComponent(formData.message)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                  >
                    <Send className="w-4 h-4" />
                    Open in Mail App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        topic: 'Software Architecture / Engineering Role',
                        message: '',
                      });
                    }}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold border ${cardSurface}`}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold mb-1">Send a Direct Inquiry</h3>
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    Select a topic so I can tailor my response to your engineering or athletic goals.
                  </p>
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs sm:text-sm">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Rohan Kulkarni"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                    Inquiry Topic
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                      darkMode
                        ? 'bg-slate-950 border-slate-800 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    <option value="Software Architecture / Engineering Role">
                      Software Architecture / Engineering Role
                    </option>
                    <option value="Technical Consulting">Technical Consulting</option>
                    <option value="Triathlon / Endurance Coaching">Triathlon / Endurance Coaching</option>
                    <option value="Event Ambassador / Pacing">Event Ambassador / Pacing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your engineering team, architecture challenge, or upcoming race target..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                      darkMode
                        ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 transition-all shadow-lg shadow-cyan-500/20"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
