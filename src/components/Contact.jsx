'use client';

import { useState } from 'react';
import AnimatedSection from './AnimatedSection';

/* ============================================
   CONTACT SECTION
   Split layout — contact info + Google Maps
   on the left, inquiry form on the right.
   Uses Web3Forms (https://web3forms.com) to
   send inquiry emails — free, no backend needed.
   ============================================ */

// Reads from .env.local → NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '';

export default function Contact() {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    classInterested: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // ── Validation ──
  const validate = () => {
    const errors = {};

    // Parent name — at least 2 characters, letters & spaces only
    if (!formData.parentName.trim()) {
      errors.parentName = 'Parent / Guardian name is required.';
    } else if (formData.parentName.trim().length < 2) {
      errors.parentName = 'Name must be at least 2 characters.';
    } else if (!/^[a-zA-Z\s.]+$/.test(formData.parentName.trim())) {
      errors.parentName = 'Name should contain only letters and spaces.';
    }

    // Phone — exactly 10 digits
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (digitsOnly.length !== 10) {
      errors.phone = 'Phone number must be exactly 10 digits.';
    }

    // Email — optional, but if filled must be valid
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    // Child name — required, at least 2 characters
    if (!formData.childName.trim()) {
      errors.childName = "Child's name is required.";
    } else if (formData.childName.trim().length < 2) {
      errors.childName = 'Name must be at least 2 characters.';
    }

    // Class — required
    if (!formData.classInterested) {
      errors.classInterested = 'Please select a class.';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Run validation
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Inquiry from ${formData.parentName} — Dolphin International School`,
          from_name: 'Dolphin School Website',
          'Parent / Guardian Name': formData.parentName,
          'Phone Number': formData.phone,
          'Email Address': formData.email || 'Not provided',
          "Child's Name": formData.childName,
          'Class Interested In': formData.classInterested,
          'Message': formData.message || 'No message',
        }),
      });

      const result = await response.json();
      console.log('Web3Forms response:', result);

      if (result.success) {
        setIsSubmitted(true);
        setFormData({
          parentName: '',
          phone: '',
          email: '',
          childName: '',
          classInterested: '',
          message: '',
        });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setSubmitError('Something went wrong. Please try again or call us directly.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-secondary-600 font-semibold text-sm uppercase tracking-wider">
              Get in Touch
            </span>
            <h2 className="section-title mt-2">Contact Us</h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full mx-auto mb-4" />
            <p className="section-subtitle">
              Have questions? We&apos;d love to hear from you. Reach out and
              we&apos;ll respond as soon as possible.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* ── Left Column: Contact Info + Map ── */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedSection>
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Our Address
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Scheme No. 78, Slice No. 5, Near Atal Khel Parisar, Behind
                    Sky Corporate Park, Vijay Nagar, Indore, Madhya Pradesh –
                    452010
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4 mt-6">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-secondary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                  <a
                    href="tel:09589611222"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    095896 11222
                  </a>
                </div>
              </div>

              {/* Follow Us */}
              <div className="flex items-start space-x-4 mt-6">
                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Follow Us
                  </h4>
                  <a
                    href="https://www.facebook.com/DolphinSchool2018"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </a>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="mt-8 rounded-2xl overflow-hidden shadow-sm border border-gray-200">
                <iframe
                  src="https://maps.google.com/maps?q=Dolphin+International+School+Scheme+78+Vijay+Nagar+Indore&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dolphin International School Location on Map"
                  className="w-full"
                />
              </div>

              {/* Direct directions link */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dolphin+International+School+Scheme+78+Vijay+Nagar+Indore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium mt-3"
              >
                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Get Directions on Google Maps
              </a>
            </AnimatedSection>
          </div>

          {/* ── Right Column: Inquiry Form ── */}
          <div className="lg:col-span-3">
            <AnimatedSection>
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-primary-700 mb-6 font-heading">
                  Online Inquiry Form
                </h3>

                {/* Success message */}
                {isSubmitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                    Thank you for your inquiry! We will contact you shortly.
                  </div>
                )}

                {/* Error message */}
                {submitError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Parent / Guardian Name *
                      </label>
                      <input
                        type="text"
                        id="parentName"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 rounded-xl border ${fieldErrors.parentName ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-primary-500 focus:ring-primary-100'} focus:ring-2 outline-none transition-all text-sm`}
                        placeholder="Enter your name"
                      />
                      {fieldErrors.parentName && (
                        <p className="mt-1 text-xs text-red-500">{fieldErrors.parentName}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        maxLength={10}
                        className={`w-full px-4 py-3 rounded-xl border ${fieldErrors.phone ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-primary-500 focus:ring-primary-100'} focus:ring-2 outline-none transition-all text-sm`}
                        placeholder="Enter 10-digit phone number"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${fieldErrors.email ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-primary-500 focus:ring-primary-100'} focus:ring-2 outline-none transition-all text-sm`}
                        placeholder="Enter email (optional)"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="childName"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Child&apos;s Name *
                      </label>
                      <input
                        type="text"
                        id="childName"
                        name="childName"
                        value={formData.childName}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 rounded-xl border ${fieldErrors.childName ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-primary-500 focus:ring-primary-100'} focus:ring-2 outline-none transition-all text-sm`}
                        placeholder="Enter child's name"
                      />
                      {fieldErrors.childName && (
                        <p className="mt-1 text-xs text-red-500">{fieldErrors.childName}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="classInterested"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Class Interested In *
                    </label>
                    <select
                      id="classInterested"
                      name="classInterested"
                      value={formData.classInterested}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${fieldErrors.classInterested ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-primary-500 focus:ring-primary-100'} focus:ring-2 outline-none transition-all text-sm bg-white`}
                    >
                      <option value="">Select a class</option>
                      <option value="playgroup">Playgroup</option>
                      <option value="nursery">Nursery</option>
                      <option value="kg">Kindergarten</option>
                      <option value="1">Class 1</option>
                      <option value="2">Class 2</option>
                      <option value="3">Class 3</option>
                      <option value="4">Class 4</option>
                      <option value="5">Class 5</option>
                      <option value="6">Class 6</option>
                      <option value="7">Class 7</option>
                      <option value="8">Class 8</option>
                    </select>
                    {fieldErrors.classInterested && (
                      <p className="mt-1 text-xs text-red-500">{fieldErrors.classInterested}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm resize-none"
                      placeholder="Any additional questions or requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary text-base py-4 !rounded-xl disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Submit Inquiry
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
