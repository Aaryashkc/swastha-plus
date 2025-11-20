import React from 'react';
import { CheckCircle, Calendar } from 'lucide-react';
import image from '../assets/image.png'
import secondimage from '../assets/second.png'
import thirdimage from '../assets/third.png'

const FeatureCard = ({ 
  badge, 
  title, 
  description, 
  features, 
  buttonText, 
  imagePosition = 'left',
  variant = 'default',
  imageSrc
}) => {
  const content = (
    <div className="space-y-6">
      <div>
        <p className="text-cyan-500 font-semibold text-sm uppercase tracking-wide mb-3">
          {badge}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
          {title}
        </h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          {description}
        </p>
      </div>

      <div className="space-y-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-cyan-500 shrink-0 mt-0.5" />
            <p className="text-gray-800 font-medium">{feature}</p>
          </div>
        ))}
      </div>

      <button className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-full transition-colors shadow-lg hover:shadow-xl">
        {buttonText}
      </button>
    </div>
  );

  const imageContent = (
    <div className={`relative ${
      variant === 'rounded' ? 'rounded-[80px]' : 
      variant === 'bordered' ? 'border-4 border-blue-950 rounded-3xl' : 
      'rounded-3xl'
    } overflow-hidden bg-linear-to-br from-gray-200 to-gray-300 flex items-center justify-center`}>
      {imageSrc ? (
        <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
      ) : (
        <div className="text-center text-gray-500 p-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-white/50 rounded-full flex items-center justify-center">
            <Calendar className="w-12 h-12" />
          </div>
          <p className="font-medium">Image Placeholder</p>
        </div>
      )}
    </div>
  );

  return (
    <div className={`grid md:grid-cols-2 gap-8 lg:gap-12 items-center ${imagePosition === 'right' ? '' : 'md:grid-flow-dense'}`}>
      <div className={imagePosition === 'right' ? 'md:order-1' : 'md:order-2'}>
        {content}
      </div>
      <div className={imagePosition === 'right' ? 'md:order-2' : 'md:order-1'}>
        {imageContent}
      </div>
    </div>
  );
};

const HealthcareFeatures = () => {

  const sections = [
    {
      badge: 'EASINESS FOR PATIENTS',
      title: 'Make a schedule in advance with the available doctor',
      description: 'Healthcare is a very painful process, especially if you\'re not taking care of your health and having regular check-ups. HealthyCarely makes it easier for everyone to schedule a doctor\'s appointment.',
      features: [
        'Make a schedule online is easy',
        'Easy to connect with doctor'
      ],
      buttonText: 'See the Doctors',
      imagePosition: 'left',
      variant: 'rounded',
      imageSrc: image 
    },
    {
      badge: 'Find Doctor',
      title: 'Find the right doctor according to your complaint',
      description: 'HealthCare.ly is a free, health app that goes beyond matching you with doctors. It actively helps you find the right doctor based on your medical and personal needs and connects you with your HealthCarely community for ongoing support throughout your journey to healthier living.',
      features: [
        '100% free app designed to help you find the right doctor for you.',
        'Available 900 doctors specialist'
      ],
      buttonText: 'See the Doctors',
      imagePosition: 'right',
      variant: 'default',
      imageSrc: secondimage 
    },
    {
      badge: 'Find Doctor',
      title: 'Find the right doctor according to your complaint',
      description: 'HealthCare.ly is a free, health app that goes beyond matching you with doctors. It actively helps you find the right doctor based on your medical and personal needs and connects you with your HealthCarely community for ongoing support throughout your journey to healthier living.',
      features: [
        '100% free app designed to help you find the right doctor for you.',
        'Available 900 doctors specialist'
      ],
      buttonText: 'See the Doctors',
      imagePosition: 'left',
      variant: 'default',
      imageSrc: thirdimage  
    }
  ];

  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {sections.map((section, index) => (
            <FeatureCard
              key={index}
              badge={section.badge}
              title={section.title}
              description={section.description}
              features={section.features}
              buttonText={section.buttonText}
              imagePosition={section.imagePosition}
              variant={section.variant}
              imageSrc={section.imageSrc}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthcareFeatures;