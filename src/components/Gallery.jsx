'use client';

import Image from 'next/image';
import AnimatedSection from './AnimatedSection';

/* ============================================
   GALLERY SECTION
   Responsive image grid with hover overlays.
   Uses original school images from /public/gallery.
   ============================================ */

const galleryImages = [
  {
    src: '/gallery/campus.jpg',
    alt: 'Dolphin International School campus front view',
    caption: 'Our Campus',
    span: 'col-span-2 row-span-2',
  },
  {
    src: '/gallery/classroom.jpg',
    alt: 'Classroom activity session at Dolphin International School',
    caption: 'Classroom Learning',
    span: '',
  },
  {
    src: '/gallery/performance.jpg',
    alt: 'Student performance on stage',
    caption: 'Student Performances',
    span: '',
  },
  {
    src: '/gallery/practical.jpg',
    alt: 'Students during practical learning session',
    caption: 'Practical Learning',
    span: '',
  },
  {
    src: '/gallery/sports.jpg',
    alt: 'Sports day event at Dolphin International School',
    caption: 'Sports Day',
    span: '',
  },
  {
    src: '/gallery/annual-day.jpg',
    alt: 'Annual day celebrations and cultural program',
    caption: 'Annual Day',
    span: 'col-span-2',
  },
  {
    src: '/gallery/festival.jpg',
    alt: 'Festival celebrations at Dolphin International School',
    caption: 'Festival Celebrations',
    span: '',
  },
  {
    src: '/gallery/prize.jpg',
    alt: 'Prize distribution ceremony',
    caption: 'Prize Distribution',
    span: '',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-secondary-600 font-semibold text-sm uppercase tracking-wider">
              Memories
            </span>
            <h2 className="section-title mt-2">Photo Gallery</h2>
            <div className="w-20 h-1 bg-accent-500 rounded-full mx-auto mb-4" />
            <p className="section-subtitle">
              Glimpses of life at Dolphin International School — where every day
              is a new adventure in learning and growth.
            </p>
          </div>
        </AnimatedSection>

        {/* Image Grid */}
        <AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`relative group rounded-2xl overflow-hidden ${image.span} ${
                  image.span.includes('row-span-2')
                    ? 'min-h-[300px] md:min-h-[400px]'
                    : 'min-h-[180px] md:min-h-[200px]'
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* Hover overlay with caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white text-sm font-medium">
                    {image.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
