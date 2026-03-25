import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const Header = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo/company-logo.png')}
        style={{ width: 600, height: 100 }}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#fff',
    paddingTop: 45,
    paddingBottom: 25,
  },
  logo: {
    width: 150,
    height: 150,
  },
});

export default Header;