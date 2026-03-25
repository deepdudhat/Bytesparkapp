import React from 'react';
import { ScrollView } from 'react-native';
import Aboutpage from '../components/Aboutpage';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutScreen = () => {
  return (
    <ScrollView>
      <Header />
      <Aboutpage />
      <Footer />
    </ScrollView>
  );
};

export default AboutScreen;