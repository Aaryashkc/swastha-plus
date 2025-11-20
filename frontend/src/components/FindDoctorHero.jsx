import React from 'react';
import { CheckCircle, UserCircle } from 'lucide-react';
import doctorImage from '../assets/doctor.png'; // Replace with actual image path

const DoctorCard = ({ name, specialty, avatar }) => {
  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
        {avatar ? (
          <img src={avatar} alt={name} className="w-full h-full rounded-full object-cover" />
        ) : (
          <UserCircle className="w-8 h-8 text-gray-400" />
        )}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900">{name}</h4>
        <p className="text-sm text-gray-600">{specialty}</p>
      </div>
    </div>
  );
};

const FindDoctorHero = () => {
  const doctors = [
    { name: 'Dr. Adinda', specialty: 'Eye Specialist', avatar: null },
    { name: 'Dr. Jackson', specialty: 'Ear Specialist', avatar: null }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-cyan-600 font-semibold text-sm uppercase tracking-wide mb-3">
                Find Doctor
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Find the right doctor according to your complaint
              </h1>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  HealthCare.ly is a free, health app that goes beyond matching you with doctors.
                </p>
                <p>
                  It actively helps you find the right doctor based on your medical and personal needs and connects you with your HealthCarely community for ongoing support throughout your journey to healthier living.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-cyan-600 shrink-0 mt-1" />
                <p className="text-gray-900 font-medium text-lg">
                  100% free app designed to help you find the right doctor for you.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-cyan-600 shrink-0 mt-1" />
                <p className="text-gray-900 font-medium text-lg">
                  Available 900 doctors specialist
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <button className="bg-blue-950 hover:bg-blue-900 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors shadow-lg hover:shadow-xl">
              See the Doctors
            </button>
          </div>

          {/* Right Content - Doctor Card & Image */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Available Doctors Card - Positioned absolutely */}
            <div className="absolute top-0 left-0 bg-white rounded-2xl shadow-2xl p-6 w-64 z-10">
              <h3 className="font-bold text-gray-900 text-lg mb-2">Available Doctors</h3>
              <p className="text-gray-500 text-sm mb-4">Select Doctors</p>
              
              <div className="space-y-3 mb-4">
                {doctors.map((doctor, index) => (
                  <DoctorCard
                    key={index}
                    name={doctor.name}
                    specialty={doctor.specialty}
                    avatar={doctor.avatar}
                  />
                ))}
              </div>

              <button className="w-full text-blue-950 font-semibold py-2 hover:bg-gray-50 rounded-lg transition-colors">
                Find Doctor
              </button>
            </div>

            {/* Large Blue Circle Background */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[529px] bg-linear-to-br from-blue-950 to-blue-900 rounded-2xl"></div>

            {/* Doctor Image - Overlapping the circle */}
            <div className="relative z-10 w-full max-w-md ml-auto">
              <img 
                src={doctorImage}
                alt="Doctor" 
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindDoctorHero;