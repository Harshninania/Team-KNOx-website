import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, Copy, Check, AlertCircle } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import SocialLinks from '../ui/SocialLinks';
import { CONTACT_INFO } from '../../data/content';

const DEPARTMENT_OPTIONS = [
  'Steering & Suspension',
  'Powertrain & Drivetrain',
  'CAE & Structural Simulation',
  'Braking Systems',
  'Electrical & Telemetry',
  'Marketing & Sponsorship',
  'Sponsorship & Corporate Partnership',
];

export const JoinUs: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const buildInquiryPayload = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const subject = `[Team KNOx Inquiry] ${department} - ${trimmedName}`;
    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Interested Department: ${department}`,
      '',
      'Message:',
      trimmedMessage,
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return { subject, body, mailtoUrl };
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!department) {
      setError('Please select an interested department.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter a short message about your inquiry.');
      return;
    }

    const { mailtoUrl } = buildInquiryPayload();
    setSubmittedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopyDetails = async () => {
    const { body } = buildInquiryPayload();
    const text = `To: ${CONTACT_INFO.email}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(`Could not access clipboard. Please email ${CONTACT_INFO.email} directly.`);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setDepartment('');
    setMessage('');
    setError(null);
    setSubmittedMailto(null);
    setCopied(false);
  };

  return (
    <section id="recruit" className="py-24 bg-surface/50 relative overflow-hidden">
      <Container>
        <SectionHeading title="Join Team KNOx" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Recruitment Info Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-[#111111]/90 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <span className="text-sm font-heading font-extrabold text-orange-500 uppercase tracking-wider block mb-2">
                RECRUITMENT & CONTACT
              </span>
              <h3 className="text-3xl font-black font-heading text-white uppercase tracking-tight mb-4">
                Be Part of the Legacy
              </h3>
              <p className="text-neutral-300 font-body text-base leading-relaxed mb-6">
                Whether you are passionate about CAD design, FEA simulation, dynamic testing, electrical telemetry, or sponsorship management, Team KNOx welcomes dedicated minds every season.
              </p>

              <div className="space-y-4 pt-4 border-t border-neutral-800 text-sm sm:text-base font-body font-medium">
                <div className="flex items-start gap-3 text-neutral-300">
                  <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.address}</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-orange-500 hover:text-orange-400 font-bold hover:underline transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-800">
              <span className="text-sm font-heading font-bold text-neutral-400 block mb-2 uppercase tracking-wider">Official Handles</span>
              <SocialLinks />
            </div>
          </motion.div>

          {/* Quick Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#111111]/90 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 flex flex-col justify-between shadow-2xl"
          >
            {submittedMailto ? (
              <div className="flex flex-col justify-center items-start gap-5 my-auto py-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-500/40 flex items-center justify-center text-orange-500">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-heading font-black text-white uppercase mb-2">
                    Inquiry Ready to Send
                  </h4>
                  <p className="text-sm sm:text-base text-neutral-300 font-body leading-relaxed">
                    Your email app should open with a pre-filled message addressed to{' '}
                    <span className="text-orange-400 font-semibold">{CONTACT_INFO.email}</span>. If it didn&apos;t open automatically, you can open it below or copy the details to send manually.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={submittedMailto}
                    className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-heading font-bold text-sm uppercase tracking-wider rounded-xl transition-colors inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDetails}
                    className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 font-heading font-bold text-sm uppercase tracking-wider rounded-xl transition-colors inline-flex items-center gap-2"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied!' : 'Copy Details'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-transparent hover:bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white font-heading font-bold text-sm uppercase tracking-wider rounded-xl transition-colors"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h4 className="text-xl font-heading font-black text-white uppercase mb-2">
                  Send Us a Message
                </h4>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 rounded-xl bg-red-500/10 border border-red-500/40 px-4 py-3 text-sm text-red-300 font-body"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-name" className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">YOUR NAME</label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      required
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body"
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-email" className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">EMAIL ADDRESS</label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      required
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-department" className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">INTERESTED DEPARTMENT</label>
                  <select
                    id="inquiry-department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body cursor-pointer"
                  >
                    <option value="">Select Subsystem or Team Interest...</option>
                    {DEPARTMENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className="text-sm font-heading font-bold text-neutral-300 block mb-1.5 tracking-wider">MESSAGE</label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your background or inquiry..."
                    required
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-orange-500 text-white text-base px-4 py-3 rounded-xl outline-none transition-colors font-body resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3.5 bg-orange-600 hover:bg-orange-500 text-white font-heading font-bold text-base uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Submit Inquiry</span>
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default JoinUs;
