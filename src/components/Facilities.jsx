'use client';

import AnimatedSection from './AnimatedSection';

/* ============================================
   FACILITIES SECTION
   Grid of facility cards with icons,
   hover effects, and clean layout.
   ============================================ */

const facilities = [
  {
    title: 'Smart Classrooms',
    description:
      'Spacious, well-ventilated, and activity-oriented classrooms designed for effective and interactive learning.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Safe Campus',
    description:
      'Secure campus environment with cooperative and attentive staff ensuring complete student safety at all times.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Activity Zones',
    description:
      'Dedicated spaces for practical learning, creative activities, art projects, and hands-on experiments.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Sports Access',
    description:
      'Our school boasts a lush, sprawling lawn and dedicated playground. Being steps away from Atal Khel Parisar, we offer an environment where children have plenty of room to run, play, and grow.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Expert Faculty',
    description:
      'Experienced, cooperative, and supportive teaching staff passionately dedicated to every student\'s success.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Child-Friendly Environment',
    description:
      'A nurturing and warm atmosphere designed to make children feel comfortable, valued, and inspired every day.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

export default function Facilities() {
  return (
    <section id="facilities" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-secondary-600 font-semibold text-sm uppercase tracking-wider">
              Infrastructure
            </span>
            <h2 className="section-title mt-2">Our Facilities</h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full mx-auto mb-4" />
            <p className="section-subtitle">
              Modern infrastructure and thoughtful amenities designed to
              support every aspect of your child&apos;s development.
            </p>
          </div>
        </AnimatedSection>

        {/* Facilities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <AnimatedSection key={index}>
              <div className="group bg-gray-50 hover:bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 h-full">
                <div className="w-14 h-14 bg-primary-100 text-primary-700 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary-700 group-hover:text-white transition-all duration-300">
                  {facility.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 font-heading">
                  {facility.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
