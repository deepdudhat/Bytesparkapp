import React from 'react';
import { ScrollView } from 'react-native';
import Contact from '../components/Contact';
import Header from '../components/Header';

const ContactScreen = () => {
  return (
    <ScrollView>
      <Header />
      <Contact />
    </ScrollView>
  );
};

export default ContactScreen;