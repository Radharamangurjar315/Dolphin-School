'use client';

import AnimatedSection from './AnimatedSection';

/* ============================================
   ADMISSIONS SECTION
   Step-by-step admission process, required
   documents list, and prominent CTA card
   with phone/inquiry links.
   ============================================ */

const admissionSteps = [
  {
    step: '01',
    title: 'Inquiry',
    description:
      'Contact us via phone or visit the school for initial inquiry about admissions and programs.',
  },
  {
    step: '02',
    title: 'Interaction',
    description:
      'Brief interaction or assessment session for the student, if applicable for the grade level.',
  },
  {
    step: '03',
    title: 'Documents',
    description:
      'Submit all required documents including birth certificate, photographs, and ID proofs.',
  },
  {
    step: '04',
    title: 'Confirmation',
    description:
      'Complete the fee payment process and receive your official admission confirmation.',
  },
];

const documents = [
  'Birth Certificate',
  'Passport-size Photographs',
  'Previous Class Report Card (if applicable)',
  'Aadhaar Card Copy (Student & Parents)',
];

export default function Admissions() {
  return (
    <section
      id="admissions"
      className="section-padding bg-gradient-to-br from-accent-50 via-white to-secondary-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-accent-100 rounded-full px-4 py-2 mb-4">
              <span className="w-2 h-2 bg-accent-500 rounded-full mr-2 animate-pulse" />
              <span className="text-accent-700 text-sm font-semibold">
                Admissions Open 2026–27
              </span>
            </div>
            <h2 className="section-title">Begin Your Child&apos;s Journey</h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full mx-auto mb-4" />
            <p className="section-subtitle">
              Join the Dolphin International School family. Our simple admission
              process makes it easy to get started.
            </p>
          </div>
        </AnimatedSection>

        {/* Admission Steps */}
        <AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {admissionSteps.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 h-full border border-gray-100">
                  <div className="text-4xl font-bold text-primary-100 mb-3 font-heading">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {/* Dashed connector between steps (desktop only) */}
                {index < admissionSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 border-t-2 border-dashed border-primary-200" />
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Required Documents */}
          <AnimatedSection>
            <div className="bg-white rounded-2xl p-8 shadow-sm h-full">
              <h3 className="text-xl font-bold text-primary-700 mb-6 font-heading flex items-center">
                <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Documents Required
              </h3>
              <ul className="space-y-3">
                {documents.map((doc, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* CTA Card */}
          <AnimatedSection>
            <div className="bg-primary-700 rounded-2xl p-8 text-white h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4 font-heading">
                Ready to Enroll?
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                Take the first step towards your child&apos;s bright future.
                Contact us today for admission inquiries or visit our campus to
                experience the Dolphin difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:09589611222"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Us Now
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white/15 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/25 hover:bg-white/25 transition-all duration-300"
                >
                  Send Inquiry
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
