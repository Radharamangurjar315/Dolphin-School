'use client';

import AnimatedSection from './AnimatedSection';

/* ============================================
   TESTIMONIALS SECTION
   Parent review cards with star ratings,
   quote styling, and clean card layout.
   ============================================ */

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Class 3 Student',
    content:
      'Dolphin International School has been wonderful for my child. The teachers are very supportive and the activity-based learning approach keeps my daughter engaged and excited about school every day.',
    rating: 5,
  },
  {
    name: 'Rajesh Patel',
    role: 'Parent of Nursery Student',
    content:
      'We are very happy with the child-friendly environment at Dolphin School. The staff is caring and attentive. My son has grown so much in confidence since joining here.',
    rating: 5,
  },
  {
    name: 'Sunita Verma',
    role: 'Parent of Class 5 Student',
    content:
      'The practical learning methods used here are excellent. My child not only learns from textbooks but through real-world activities. The school truly nurtures young minds.',
    rating: 5,
  },
];

/** Renders a row of star icons based on rating */
function StarRating({ rating }) {
  return (
    <div className="flex space-x-1" aria-label={`Rated ${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-accent-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-secondary-600 font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="section-title mt-2">What Parents Say</h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full mx-auto mb-4" />
            <p className="section-subtitle">
              Hear from the families who trust us with their children&apos;s
              education and future.
            </p>
          </div>
        </AnimatedSection>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index}>
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                {/* Decorative quote icon */}
                <svg
                  className="w-10 h-10 text-primary-200 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>

                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                <div className="border-t border-gray-100 pt-4 mt-auto">
                  <StarRating rating={testimonial.rating} />
                  <div className="mt-2">
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
