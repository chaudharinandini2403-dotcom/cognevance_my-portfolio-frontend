import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Container from '../common/Container.jsx';
import { submitContactMessage } from '../../services/api.js';
import { 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

const FIELD_RULES = {
  name: (v) => !v.trim() ? 'Full name is required.' : v.trim().length < 2 ? 'Name must be at least 2 characters.' : '',
  email: (v) => !v.trim() ? 'Email address is required.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? 'Please enter a valid email address.' : '',
  subject: (v) => !v.trim() ? 'Subject is required.' : v.trim().length < 4 ? 'Subject must be at least 4 characters.' : '',
  message: (v) => !v.trim() ? 'Message is required.' : v.trim().length < 20 ? `Write at least 20 characters (${v.trim().length}/20 so far).` : ''
};

const FIELD_META = [
  { name: 'name',    label: 'Full Name',       type: 'text',     placeholder: 'e.g. Nayana Chaudhari' },
  { name: 'email',   label: 'Email Address',   type: 'email',    placeholder: 'you@domain.com' },
  { name: 'subject', label: 'Subject',         type: 'text',     placeholder: 'How can I help?' },
];

const inputStyle = (hasError) => ({
  width: '100%',
  padding: '1rem 1.25rem',
  backgroundColor: 'rgba(7,19,17,0.6)',
  border: `1px solid ${hasError ? '#ef4444' : 'rgba(214,168,95,0.3)'}`,
  borderRadius: '6px',
  color: '#F4EFE6',
  fontFamily: 'var(--font-sans)',
  fontSize: '1rem',
  outline: 'none',
  transition: 'border-color 0.2s ease',
  boxSizing: 'border-box',
  appearance: 'none',
  WebkitAppearance: 'none'
});

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ loading: false, success: null, error: null });
  const [isCooldown, setIsCooldown] = useState(false);
  const shouldReduce = useReducedMotion();

  const validate = (field, value) => FIELD_RULES[field]?.(value) || '';

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(p => ({ ...p, [name]: true }));
    setErrors(p => ({ ...p, [name]: validate(name, value) }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(p => ({ ...p, [name]: value }));
    if (touched[name]) setErrors(p => ({ ...p, [name]: validate(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(values).forEach(f => { const e = validate(f, values[f]); if (e) newErrors[f] = e; });
    setErrors(newErrors);
    setTouched({ name: true, email: true, subject: true, message: true });
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.loading || isCooldown) return;
    if (!validateAll()) return;

    setStatus({ loading: true, success: null, error: null });

    try {
      const result = await submitContactMessage(values);
      if (result.success) {
        setStatus({ loading: false, success: result.message || 'Message dispatched successfully.', error: null });
        setIsCooldown(true);
        setTimeout(() => setIsCooldown(false), 3000);
      } else {
        setStatus({ loading: false, success: null, error: result.error || 'An error occurred. Please try again.' });
      }
    } catch {
      setStatus({ loading: false, success: null, error: 'Network error. Please verify your connection and retry.' });
    }
  };

  const handleSendAnother = () => {
    setValues({ name: '', email: '', subject: '', message: '' });
    setTouched({});
    setErrors({});
    setStatus({ loading: false, success: null, error: null });
  };

  return (
    <section
      id="contact"
      className="atelier-grid-bg"
      style={{
        padding: '7rem 0',
        backgroundColor: '#071311',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center'
      }}
      aria-label="Contact the Atelier"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, rgba(18,60,53,0.4) 0%, transparent 65%)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />

      <Container size="xl" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '5rem',
            alignItems: 'start'
          }}
        >
          {/* Left: Oversized editorial typography panel */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <span className="atelier-badge-pill">CHAPTER 06 &bull; DISPATCH</span>
            </div>

            <h2
              className="atelier-display-title"
              style={{
                fontSize: 'clamp(2.75rem, 6vw, 5.5rem)',
                color: '#F4EFE6',
                margin: '0 0 1rem 0',
                fontWeight: 900,
                lineHeight: 1.0
              }}
            >
              LET'S
              <br />
              <span style={{ color: '#D6A85F' }}>CONNECT</span>
            </h2>

            <div className="atelier-gold-accent-line" style={{ margin: '1.5rem 0' }} />

            <p
              className="atelier-editorial-text"
              style={{
                color: '#E8DDCB',
                fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                lineHeight: 1.65,
                margin: '0 0 2.5rem 0'
              }}
            >
              Whether you're proposing a collaboration, exploring a full-stack build,  
              or simply wish to exchange ideas — the atelier welcomes all thoughtful dispatches.
            </p>

            {/* Contact Info Capsules */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                className="atelier-card-frame"
                style={{
                  borderRadius: '6px',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(214,168,95,0.12)',
                    border: '1px solid rgba(214,168,95,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Mail size={18} style={{ color: '#D6A85F' }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#D6A85F', fontFamily: 'var(--font-mono)', marginBottom: '0.2rem' }}>
                    Email
                  </div>
                  <div style={{ color: '#F4EFE6', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                    nayana.chaudhari.dev@example.com
                  </div>
                </div>
              </div>

              <div
                className="atelier-card-frame"
                style={{
                  borderRadius: '6px',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(214,168,95,0.12)',
                    border: '1px solid rgba(214,168,95,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <MapPin size={18} style={{ color: '#D6A85F' }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#D6A85F', fontFamily: 'var(--font-mono)', marginBottom: '0.2rem' }}>
                    Location
                  </div>
                  <div style={{ color: '#F4EFE6', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                    India — Open to Remote
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Elegant Form */}
          <div>
            {status.success ? (
              /* Success confirmation state */
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="atelier-card-frame"
                style={{
                  borderRadius: '10px',
                  padding: '3rem 2.5rem',
                  textAlign: 'center',
                  borderColor: 'rgba(16,185,129,0.4)'
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(16,185,129,0.1)',
                    border: '2px solid rgba(16,185,129,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto'
                  }}
                >
                  <CheckCircle2 size={30} style={{ color: '#10b981' }} />
                </div>
                <h3 className="atelier-display-title" style={{ fontSize: '1.5rem', color: '#F4EFE6', margin: '0 0 0.75rem 0' }}>
                  DISPATCH RECEIVED
                </h3>
                <p style={{ color: '#E8DDCB', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                  {status.success} Thank you for reaching out — I will respond thoughtfully within 24 hours.
                </p>
                <button
                  onClick={handleSendAnother}
                  className="atelier-btn-magnetic atelier-btn-outline"
                >
                  <MessageSquare size={16} />
                  <span>Send Another Dispatch</span>
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="atelier-card-frame"
                style={{ borderRadius: '10px', padding: '2.5rem' }}
              >
                <h3
                  className="atelier-display-title"
                  style={{
                    fontSize: '1.35rem',
                    color: '#F4EFE6',
                    margin: '0 0 1.75rem 0',
                    fontWeight: 700
                  }}
                >
                  ATELIER DISPATCH FORM
                </h3>

                {/* Error status bar */}
                {status.error && (
                  <div
                    style={{
                      marginBottom: '1.25rem',
                      padding: '1rem 1.25rem',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(239,68,68,0.1)',
                      border: '1px solid rgba(239,68,68,0.3)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      color: '#fca5a5',
                      fontSize: '0.875rem'
                    }}
                  >
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                    {status.error}
                  </div>
                )}

                {/* Top three fields */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  {FIELD_META.map(({ name, label, type, placeholder }) => {
                    const hasError = !!(touched[name] && errors[name]);
                    return (
                      <div key={name}>
                        <label
                          htmlFor={`contact-${name}`}
                          style={{
                            display: 'block',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            color: '#D6A85F',
                            marginBottom: '0.4rem'
                          }}
                        >
                          {label}
                        </label>
                        <input
                          id={`contact-${name}`}
                          type={type}
                          name={name}
                          value={values[name]}
                          placeholder={placeholder}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          style={inputStyle(hasError)}
                          aria-invalid={hasError}
                          aria-describedby={hasError ? `${name}-err` : undefined}
                        />
                        {hasError && (
                          <p id={`${name}-err`} role="alert" style={{ margin: '0.35rem 0 0 0', fontSize: '0.78rem', color: '#fca5a5' }}>
                            {errors[name]}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {/* Message textarea */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: '#D6A85F',
                        marginBottom: '0.4rem'
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      placeholder="Tell me about your vision, project, or question…"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      style={{
                        ...inputStyle(!!(touched.message && errors.message)),
                        resize: 'vertical',
                        minHeight: '130px'
                      }}
                      aria-invalid={!!(touched.message && errors.message)}
                      aria-describedby={touched.message && errors.message ? 'message-err' : undefined}
                    />
                    {touched.message && errors.message && (
                      <p id="message-err" role="alert" style={{ margin: '0.35rem 0 0 0', fontSize: '0.78rem', color: '#fca5a5' }}>
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status.loading || isCooldown}
                  className="atelier-btn-magnetic atelier-btn-gold"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    opacity: status.loading || isCooldown ? 0.7 : 1,
                    cursor: status.loading || isCooldown ? 'not-allowed' : 'pointer'
                  }}
                  aria-busy={status.loading}
                >
                  {status.loading ? (
                    <>
                      <Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} />
                      <span>Dispatching…</span>
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      <span>Send Dispatch</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <p style={{ margin: '1rem 0 0 0', textAlign: 'center', fontSize: '0.75rem', color: '#E8DDCB', opacity: 0.6, fontFamily: 'var(--font-mono)' }}>
                  Secured by rate-limiting · Your information is handled privately.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
