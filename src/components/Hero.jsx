import Image from 'next/image';

/* ============================================
   HERO SECTION
   Full-screen hero with background image,
   gradient overlay, strong headline,
   CTA buttons, and key school stats.
   ============================================ */

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920&q=80"
          alt="Dolphin International School campus"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/85 via-primary-800/75 to-secondary-900/80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        {/* Admission Badge */}
        <div className="inline-flex items-center bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
          <span className="w-2 h-2 bg-accent-400 rounded-full mr-2 animate-pulse" />
          <span className="text-white/90 text-sm font-medium">
            Admissions Open 2026–27
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Dolphin International
          <span className="block text-secondary-300">School, Indore</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-white/85 font-light mb-4 max-w-3xl mx-auto italic">
          &ldquo;Nurturing Young Minds for a Brighter Tomorrow&rdquo;
        </p>

        <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto">
          Quality education from Playgroup to Class 8 with practical learning,
          modern infrastructure, and dedicated faculty.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#admissions"
            className="btn-accent text-base px-8 py-4 !rounded-xl"
          >
            Apply for Admission
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/25 hover:bg-white/20 transition-all duration-300"
          >
            Explore More
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* Key Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { number: '7+', label: 'Years of Excellence' },
            { number: '500+', label: 'Happy Students' },
            { number: 'PG–8', label: 'Classes Offered' },
            { number: '50+', label: 'Expert Faculty' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white font-heading">
                {stat.number}
              </div>
              <div className="text-sm text-white/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
