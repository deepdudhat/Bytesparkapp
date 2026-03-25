import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Footer = () => {
  return (
    <View style={styles.container}>
      <Text style={{ color: '#fff' }}>© 2025 ByteSpark. All rights reserved.</Text>
    </View>
  );  
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#3b6ef5',
    alignItems: 'center'
  }
});

export default Footer;