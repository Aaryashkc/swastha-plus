import React from 'react';

const StatCard = ({ number, title, subtitle }) => {
  return (
    <div className="bg-white rounded-lg p-8 text-center">
      <div className="w-full h-1 bg-blue-900 rounded-full mb-8"></div>
      <h3 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
        {number}
      </h3>
      <h4 className="text-xl font-bold text-gray-900 mb-2">
        {title}
      </h4>
      <p className="text-gray-400 text-sm">
        {subtitle}
      </p>
    </div>
  );
};

const StatisticsSection = () => {
  const stats = [
    {
      number: '900+',
      title: 'Verified Specialist',
      subtitle: 'Highly Verified'
    },
    {
      number: '45000+',
      title: 'Happy Costumers',
      subtitle: 'Highly Performance'
    },
    {
      number: '99,7%',
      title: 'Positive Feedback',
      subtitle: 'Costumers Approve'
    }
  ];

  return (
    <div className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <p className="text-cyan-500 font-semibold text-sm uppercase tracking-wide mb-3">
            Our Statistic
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            We're employee benefit at 7500+ hospital
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              number={stat.number}
              title={stat.title}
              subtitle={stat.subtitle}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatisticsSection;