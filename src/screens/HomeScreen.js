import React from 'react';
import { ScrollView } from 'react-native';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Services from '../components/Services';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import Footer from '../components/Footer';

const HomeScreen = () => {
  return (
    <ScrollView>
      <Header />
      <HeroSection />
      <Services />
      <About />
      <WhyChooseUs />
      <Footer />
    </ScrollView>
  );
};

export default HomeScreen;