import React from 'react';

// Configuration constants
const CONTENT = {
  heading: 'What is Swastha Plus?',
  paragraphs: [
    'Swastha Plus is a next-generation medical assistance app built to make healthcare simple, accessible, and smart.',
    'From booking doctor and lab appointments to scheduling home sample collections and making secure online payments — everything is just a tap away.',
    'With both free and paid telemedicine options (audio/video consultations), Swastha Plus connects you with trusted doctors anytime, anywhere.',
    'Your health, your comfort — powered by technology.'
  ],
  cta: 'Contact Us',
  image: {
    src: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=800&fit=crop',
    alt: 'Professional doctor with stethoscope'
  }
};

const COLORS = {
  primary: '#0090ba',
  primaryHover: '#0d1a63',
  background: '#10217d'
};

// Decorative dots component
const DecorativeDots = ({ count = 6 }) => (
  <div className="absolute bottom-8 left-12 opacity-10 pointer-events-none" aria-hidden="true">
    <div className="flex gap-2">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="w-2 h-2 bg-white rounded-full" />
      ))}
    </div>
  </div>
);

// Main component
const HeroPage = () => {
  const handleContactClick = () => {
    // Add your contact navigation logic here
    console.log('Contact button clicked');
  };

  return (
    <section 
      className="relative pt-4 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="relative grid grid-cols-1 lg:grid-cols-3">
        
        {/* Left Column - Hero Image */}
        <div className="relative h-[500px] lg:h-[600px] w-full lg:w-[600px]">
          <div className="absolute inset-0 -left-8 lg:left-0">
            <img
              src={CONTENT.image.src}
              alt={CONTENT.image.alt}
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            {/* Gradient overlay */}
            <div 
              className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-[#10217d]/30"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Right Column - Content */}
        <div 
          className="relative w-full lg:w-[1030px] h-[600px]"
          style={{ backgroundColor: COLORS.background }}
        >
          <div className="absolute inset-0 flex items-center">
            <div className="w-full px-8 sm:px-12 lg:px-16 xl:px-24 py-8">
              
              <h1 
                id="hero-heading"
                className="text-white text-2xl sm:text-3xl lg:text-[30px] font-bold mb-8 lg:mb-10 leading-tight"
              >
                {CONTENT.heading}
              </h1>
              
              <div className="space-y-4 text-white leading-relaxed mb-8 lg:mb-10">
                {CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-[16px] text-white/90">
                    {paragraph}
                  </p>
                ))}
              </div>

              <button
                onClick={handleContactClick}
                className="text-white font-semibold text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-3.5 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg focus:outline-none focus:ring-4 focus:ring-[#10217d]/50"
                style={{ 
                  backgroundColor: COLORS.primary,
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = COLORS.primaryHover}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = COLORS.primary}
                aria-label="Contact Swastha Plus support team"
              >
                {CONTENT.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroPage;