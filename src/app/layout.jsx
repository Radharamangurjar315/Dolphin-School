import './globals.css';

/* ============================================
   ROOT LAYOUT
   Defines global metadata, fonts, and HTML structure.
   ============================================ */

export const metadata = {
  title: 'Dolphin International School, Indore | Nurturing Young Minds',
  description:
    'Dolphin International School is a reputed educational institution in Vijay Nagar, Indore offering quality education from Playgroup to Class 8 with practical learning, modern infrastructure, and dedicated faculty.',
  keywords:
    'Best School in Vijay Nagar Indore, Play School in Scheme 78 Indore, Nursery School in Indore, Primary School in Vijay Nagar Indore, Top Practical Learning School in Indore, English Medium School in Indore, Affordable School in Vijay Nagar Indore, Schools near Atal Khel Parisar Indore, International School in Indore, Playgroup School in Indore',
  openGraph: {
    title: 'Dolphin International School, Indore',
    description:
      'Nurturing Young Minds for a Brighter Tomorrow — Quality education from Playgroup to Class 8 with practical learning and overall personality development.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Dolphin International School',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta name="theme-color" content="#0C4A6E" />
        <meta
          name="google-site-verification"
          content="your-verification-code"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
