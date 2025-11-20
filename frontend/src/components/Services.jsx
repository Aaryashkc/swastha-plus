import React from 'react';
import { Users, Wallet, Truck, Video, Bell, FileText, FlaskConical, Scale, Home } from 'lucide-react';

const ServiceCard = ({ title, description, icon: Icon, highlighted = false }) => {
  return (
    <div className={`rounded-lg p-6 transition-all duration-300 hover:shadow-lg ${
      highlighted 
        ? 'bg-blue-50 border-2 border-blue-500' 
        : 'bg-gray-50 border border-gray-200'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <Icon className="w-8 h-8 text-gray-800 shrink-0 ml-3" />
      </div>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

const ServicesPage = () => {
  const services = [
    {
      title: 'Top Doctors of Nepal',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: Users,
      highlighted: false
    },
    {
      title: 'Online Payment',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: Wallet,
      highlighted: false
    },
    {
      title: 'Quick Service',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: Truck,
      highlighted: false
    },
    {
      title: 'Telemedicine',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: Video,
      highlighted: false
    },
    {
      title: 'Notification System',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: Bell,
      highlighted: false
    },
    {
      title: 'Patient Record',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: FileText,
      highlighted: false
    },
    {
      title: 'Top Labs of Nepal',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: FlaskConical,
      highlighted: false
    },
    {
      title: 'Compare Test Price',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: Scale,
      highlighted: false
    },
    {
      title: 'Lab Test From Home',
      description: 'We have Doctors from some the of the best Hospitals and Clinics across Nepal',
      icon: Home,
      highlighted: false
    }
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-wide mb-2">
            SERVICES
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Convenient, fast, and secure healthcare services
          </h1>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              highlighted={service.highlighted}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;