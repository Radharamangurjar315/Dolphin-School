'use client';

import AnimatedSection from './AnimatedSection';

/* ============================================
   VISION & MISSION SECTION
   Dark themed section with two side-by-side
   cards — vision statement and mission points.
   ============================================ */

const missionPoints = [
  'To provide holistic education through practical and activity-based learning.',
  'To nurture students with care, compassion, and strong ethical values.',
  'To develop leadership qualities and social responsibility in students.',
  'To maintain high standards of academic excellence and innovation.',
];

export default function VisionMission() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 relative overflow-hidden">
      {/* Subtle background circles */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-12">
            <span className="text-secondary-300 font-semibold text-sm uppercase tracking-wider">
              Our Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading mt-2">
              Vision &amp; Mission
            </h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full mx-auto" />
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <AnimatedSection>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/15 hover:bg-white/15 transition-all duration-300 h-full">
              <div className="w-14 h-14 bg-accent-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-heading">
                Our Vision
              </h3>
              <p className="text-white/80 leading-relaxed text-lg">
                To create a dynamic learning environment that fosters academic excellence,
                creativity, discipline, and strong moral values.
              </p>
            </div>
          </AnimatedSection>

          {/* Mission Card */}
          <AnimatedSection>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/15 hover:bg-white/15 transition-all duration-300 h-full">
              <div className="w-14 h-14 bg-secondary-500/20 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-secondary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-heading">
                Our Mission
              </h3>
              <ul className="space-y-3">
                {missionPoints.map((point, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-secondary-300 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-white/80">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
