import React from 'react';
import ContactSection from '../components/ContactSection';

const DoctorCard = ({ name, specialty, location, image }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="aspect-3/4 overflow-hidden bg-linear-to-br from-gray-100 to-gray-200">
        {image ? (
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center text-gray-400">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-300"></div>
              <p className="text-sm">Doctor Image</p>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {name}
        </h3>
        <p className="text-blue-600 font-medium mb-1">
          {specialty}
        </p>
        <p className="text-gray-500 text-sm">
          {location}
        </p>
      </div>
    </div>
  );
};

const OurTeam = () => {
  const doctors = [
    {
      name: 'Dr Y K Mishra',
      specialty: 'Cardiac Surgeon',
      location: 'New Delhi, India',
      image: null
    },
    {
      name: 'Dr. Sandeep Vaishya',
      specialty: 'Neurosurgeon',
      location: 'Gurgaon, India',
      image: null
    },
    {
      name: 'Dr. Rajeev Verma',
      specialty: 'Orthopaedic and Joint Replacement Surgeon',
      location: 'New Delhi, India',
      image: null
    },
    {
      name: 'Dr. Ajay kaul',
      specialty: 'Cardiac Surgeon',
      location: 'New Delhi, India',
      image: null
    },
    {
      name: 'Dr Naresh Terhan',
      specialty: 'Cardiac Surgeon',
      location: 'Gurgaon, India',
      image: null
    },
    {
      name: 'Dr Vinod Raina',
      specialty: 'Medical Oncologist',
      location: 'Gurgaon, India',
      image: null
    },
    {
      name: 'Dr Arun Saroha',
      specialty: 'Neurosurgeon',
      location: 'India',
      image: null
    },
    {
      name: 'Dr Priya Sharma',
      specialty: 'Pediatrician',
      location: 'Mumbai, India',
      image: null
    }
  ];

  return (
    <div className="bg-linear-to-b from-white to-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-950">
            Our Top Rated <span className="text-cyan-500">Team</span>
          </h2>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {doctors.map((doctor, index) => (
            <DoctorCard
              key={index}
              name={doctor.name}
              specialty={doctor.specialty}
              location={doctor.location}
              image={doctor.image}
            />
          ))}
        </div>
      </div>
     <ContactSection />
    </div>
  );
};

export default OurTeam;