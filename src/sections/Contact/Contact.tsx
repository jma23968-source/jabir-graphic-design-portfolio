import React, { useState } from 'react';
import {
  Mail,
  Phone,
  ExternalLink,
  Copy,
  Check,
  Send,
  MapPin,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { DESIGNER, CONTACT_DATA } from '../../data/siteData';
import { sanitizeHeaderInput, sanitizeMessageBody } from '../../utils/security';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Logo Design');
  const [message, setMessage] = useState('');
  const [invalidFields, setInvalidFields] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorStatus(null);

    const safeName = sanitizeHeaderInput(fullName, 100);
    const safeEmail = sanitizeHeaderInput(email, 120);
    const safeType = sanitizeHeaderInput(projectType, 100);
    const safeMessage = sanitizeMessageBody(message, 2500);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nextInvalidFields = [
      ...(!safeName ? ['full-name'] : []),
      ...(!emailRegex.test(safeEmail) ? ['email-address'] : []),
      ...(!safeMessage ? ['message'] : []),
    ];
    setInvalidFields(nextInvalidFields);
    if (nextInvalidFields.length) {
      const validationMessages = [
        ...(!safeName ? ['Please enter your full name.'] : []),
        ...(!emailRegex.test(safeEmail) ? ['Please provide a valid email address.'] : []),
        ...(!safeMessage ? ['Please enter your project details or message.'] : []),
      ];
      setErrorStatus(validationMessages.join(' '));
      document.getElementById(nextInvalidFields[0])?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(DESIGNER.formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: safeName,
          email: safeEmail,
          projectType: safeType,
          message: safeMessage,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFullName('');
        setEmail('');
        setMessage('');
      } else {
        const data = await response.json().catch(() => null);
        if (data && Array.isArray(data.errors) && data.errors.length > 0) {
          setErrorStatus(
            data.errors.map((err: { message?: string }) => err.message || 'Validation error').join(', ')
          );
        } else {
          setErrorStatus(
            `Unable to send message right now (status ${response.status}). Please email ${DESIGNER.email} directly.`
          );
        }
      }
    } catch {
      setErrorStatus(
        `Network error while sending message. Please reach out directly at ${DESIGNER.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-evergreen/96 text-ivory py-20 md:py-28 px-6 md:px-12 border-t border-gold/22 text-left overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* 2-Column Contact Grid */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Section Intro and Direct Channels (5 cols) */}
          <div className="min-w-0 space-y-14 lg:col-span-5">
            <div className="max-w-2xl reveal-on-scroll">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold mb-3 flex items-center gap-2.5">
                <span className="w-5 h-px bg-gold" />
                <span>08 / Contact</span>
              </p>
              <h2
                id="contact-heading"
                className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-ivory tracking-tight"
              >
                {CONTACT_DATA.headline}
              </h2>
              <p className="font-body text-base text-ivory/78 mt-3">
                {CONTACT_DATA.supportingText}
              </p>
            </div>

            <div className="min-w-0 space-y-8 reveal-on-scroll">
              <div className="divide-y divide-ivory/12 border-y border-ivory/12">
                {/* Email */}
                <div className="py-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl icon-glass-dark flex items-center justify-center shrink-0">
                      <Mail size={18} strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-mono uppercase tracking-wider text-gold block">
                        Email
                      </span>
                      <a
                        href={`mailto:${DESIGNER.email}`}
                        className="font-medium text-sm text-ivory hover:text-gold transition-colors truncate block mt-0.5"
                      >
                        {DESIGNER.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="min-h-[44px] px-3 py-2 rounded-full bg-evergreen-deep border border-ivory/16 text-xs text-ivory/85 hover:border-gold transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check size={12} strokeWidth={1.75} className="text-gold" />
                        <span className="text-gold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} strokeWidth={1.75} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="py-5 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl icon-glass-dark flex items-center justify-center shrink-0">
                    <Phone size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gold block">
                      Phone
                    </span>
                    <a
                      href={DESIGNER.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-sm text-ivory hover:text-gold transition-colors mt-0.5 inline-flex items-center gap-1.5"
                    >
                      <span>{DESIGNER.phone}</span>
                      <ExternalLink size={12} strokeWidth={1.75} className="text-gold" />
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="py-5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl icon-glass-dark flex items-center justify-center shrink-0">
                    <MapPin size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-gold block">
                      Location
                    </span>
                    <p className="font-medium text-sm text-ivory mt-0.5">
                      {DESIGNER.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Profiles */}
              <div className="space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold block">
                  Profiles
                </span>
                <div className="flex flex-wrap gap-2.5 text-xs">
                  {[
                    { label: 'Behance', href: DESIGNER.behance },
                    { label: 'LinkedIn', href: DESIGNER.linkedin },
                    { label: 'Facebook', href: DESIGNER.facebook },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-full btn-glass-dark inline-flex items-center gap-1.5"
                    >
                      <span>{social.label}</span>
                      <ExternalLink size={12} strokeWidth={1.75} className="text-gold" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Frosted Evergreen Panel + Warm Ivory Form Fields (7 cols) */}
          <div className="min-w-0 rounded-2xl p-6 glass-evergreen-card reveal-on-scroll sm:p-8 lg:col-span-7">
            <div className="pb-5 mb-6 border-b border-ivory/12">
              <h3 className="font-heading font-bold text-xl text-ivory">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-ivory/75 mt-1">
                Share your requirements and I will respond directly via email.
              </p>
            </div>

            {isSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="p-8 rounded-xl bg-evergreen-deep border border-gold/45 text-center space-y-3"
              >
                <div className="w-11 h-11 rounded-full bg-gold/15 border border-gold/50 text-gold flex items-center justify-center mx-auto">
                  <Check size={20} strokeWidth={1.75} />
                </div>
                <h4 className="font-heading font-semibold text-lg text-ivory">
                  Message Sent
                </h4>
                <p className="text-xs sm:text-sm text-ivory/80 max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. Your message has been received and {DESIGNER.displayName} will reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 px-5 py-2.5 rounded-full btn-ivory-primary text-xs font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate aria-busy={isSubmitting}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block font-mono text-xs uppercase tracking-wider text-ivory/88 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="full-name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      value={fullName}
                      aria-invalid={invalidFields.includes('full-name')}
                      aria-describedby={invalidFields.includes('full-name') && errorStatus ? 'contact-form-error' : undefined}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setInvalidFields([]);
                        setErrorStatus(null);
                      }}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl cv-input text-sm"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email-address"
                      className="block font-mono text-xs uppercase tracking-wider text-ivory/88 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email-address"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      value={email}
                      aria-invalid={invalidFields.includes('email-address')}
                      aria-describedby={invalidFields.includes('email-address') && errorStatus ? 'contact-form-error' : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setInvalidFields([]);
                        setErrorStatus(null);
                      }}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl cv-input text-sm"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <label
                    htmlFor="project-type"
                    className="block font-mono text-xs uppercase tracking-wider text-ivory/88 mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="project-type"
                    name="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl cv-input text-sm"
                  >
                    <option value="Logo Design">Logo Design</option>
                    <option value="Poster Design">Poster Design</option>
                    <option value="YouTube Thumbnail Design">YouTube Thumbnail Design</option>
                    <option value="Social Media Graphics">Social Media Graphics</option>
                    <option value="Promotional Banner Design">Promotional Banner Design</option>
                    <option value="Photo Editing">Photo Editing</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs uppercase tracking-wider text-ivory/88 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    maxLength={2500}
                    value={message}
                    aria-invalid={invalidFields.includes('message')}
                    aria-describedby={invalidFields.includes('message') && errorStatus ? 'contact-form-error' : undefined}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setInvalidFields([]);
                      setErrorStatus(null);
                    }}
                    placeholder="Describe your project idea, timeline, or design goals..."
                    className="w-full min-h-[150px] px-4 py-3 rounded-xl cv-input text-sm resize-y"
                  />
                </div>

                {/* Error Feedback */}
                {errorStatus && (
                  <div
                    id="contact-form-error"
                    role="alert"
                    className="p-3.5 rounded-xl bg-evergreen-deep border border-gold text-xs text-ivory flex items-center gap-2.5"
                  >
                    <AlertCircle size={16} strokeWidth={1.75} className="shrink-0 text-gold" />
                    <span>{errorStatus}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 px-6 rounded-full btn-ivory-primary font-heading font-semibold text-xs tracking-wider uppercase cursor-pointer flex items-center justify-center gap-2 disabled:opacity-55 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} strokeWidth={1.75} className="animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} strokeWidth={1.75} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
