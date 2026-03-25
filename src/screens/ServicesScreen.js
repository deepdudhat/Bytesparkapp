import React from 'react';
import { ScrollView } from 'react-native';
import Services from '../components/Servicespage';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ServicesScreen = () => {
  return (
    <ScrollView>
      <Header />
      <Services />
      <Footer />
    </ScrollView>
  );
};

export default ServicesScreen;