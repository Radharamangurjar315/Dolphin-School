'use client';

import AnimatedSection from './AnimatedSection';

/* ============================================
   ACADEMICS SECTION
   Displays academic programs (4 level cards),
   teaching approach highlights, and medium
   of instruction info.
   ============================================ */

const academicPrograms = [
  {
    level: 'Early Years',
    classes: 'Playgroup & Nursery',
    description:
      'A gentle introduction to learning through play, exploration, and creative activities in a safe and nurturing environment.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    colorClasses: 'bg-pink-50 text-pink-600 border-pink-200',
  },
  {
    level: 'Kindergarten',
    classes: 'KG-1 & KG-2',
    description:
      'Building foundational skills through structured activities, phonics, numbers, and social interaction.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    colorClasses: 'bg-purple-50 text-purple-600 border-purple-200',
  },
  {
    level: 'Primary',
    classes: 'Classes 1 to 5',
    description:
      'Comprehensive curriculum focusing on core subjects, language skills, and holistic development through practical learning.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    colorClasses: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  {
    level: 'Middle School',
    classes: 'Classes 6 to 8',
    description:
      'Advanced academics with focus on analytical thinking, subject depth, and preparation for higher education.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    colorClasses: 'bg-teal-50 text-teal-600 border-teal-200',
  },
];

const teachingApproach = [
  {
    title: 'Activity-Based Learning',
    desc: 'Hands-on experiences that make learning engaging and memorable',
  },
  {
    title: 'Child-Centered Approach',
    desc: "Individual attention to each student's unique learning style",
  },
  {
    title: 'English Medium',
    desc: 'Instruction in English to prepare students for global opportunities',
  },
  {
    title: 'Holistic Development',
    desc: 'Focus on academics, arts, sports, and moral values',
  },
];

export default function Academics() {
  return (
    <section id="academics" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-secondary-600 font-semibold text-sm uppercase tracking-wider">
              Our Programs
            </span>
            <h2 className="section-title mt-2">Academic Excellence</h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full mx-auto mb-4" />
            <p className="section-subtitle">
              Comprehensive education from early years through middle school,
              designed to build strong foundations and inspire lifelong learning.
            </p>
          </div>
        </AnimatedSection>

        {/* Program Level Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {academicPrograms.map((program, index) => {
            const [bgColor, textColor, borderColor] =
              program.colorClasses.split(' ');
            return (
              <AnimatedSection key={index}>
                <div
                  className={`bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border ${borderColor} h-full group`}
                >
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${bgColor} ${textColor} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {program.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 font-heading">
                    {program.level}
                  </h3>
                  <p className="text-sm font-semibold text-primary-600 mb-3">
                    {program.classes}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Teaching Approach Card */}
        <AnimatedSection>
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
            <h3 className="text-2xl font-bold text-primary-700 mb-8 font-heading text-center">
              Our Teaching Approach
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {teachingApproach.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
