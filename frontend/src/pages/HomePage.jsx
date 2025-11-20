import React from 'react'
import HeroPage from '../components/Hero'
import ServicesPage from '../components/Services'
import FindDoctorHero from '../components/FindDoctorHero'
import HealthcareFeatures from '../components/HealthCareFeatures'
import StatisticsSection from '../components/StatisticsSection'
import ContactSection from '../components/ContactSection'

const HomePage = () => {
  return (
    <div>
      <HeroPage />
      <ServicesPage />
      <FindDoctorHero />
      <HealthcareFeatures />
      <StatisticsSection />
      <ContactSection />
    </div>
  )
}

export default HomePage