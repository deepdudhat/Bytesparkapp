import React from 'react';
import { View, Pressable, Text, ImageBackground, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const HeroSection = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require("./../assets/homehero-bg.png")}
      style={styles.container}
      resizeMode="cover"
    >
      <View>
        <Text style={styles.title}>Spark Your Digital Dreams</Text>
        <Text style={styles.subtitle}>
          Building digital solutions that help businesses grow faster
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed ? styles.buttonPressed : styles.buttonDefault,
          ]}
          onPress={() => navigation.navigate('Contact')}
        >
          {({ pressed }) => (
            <Text style={[styles.text, pressed && styles.textPressed]}>
              Let's Get Started
            </Text>
          )}
        </Pressable>
      </View>
    </ImageBackground >
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 30,
    paddingBottom: 50,
    alignItems: 'center',
    backgroundColor: '#d8e2fa',
    height: 500,
    justifyContent: 'center',
    alignContent: 'center',
  },
  title: {
    fontFamily: 'Segoe UI Bold',
    lineHeight: 55,
    fontSize: 45,
    color: '#3b6ef5',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Segoe UI',
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 10,
    color: '#555',
    paddingBottom: 25,
  },
  button: {
    width: 200,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    marginHorizontal: "auto",
  },
  buttonDefault: {
    backgroundColor: 'transparent',
    borderColor: '#2F6BFF',
  },
  buttonPressed: {
    backgroundColor: '#2F6BFF',
    borderColor: '#2F6BFF',
  },
  text: {
    fontWeight: '600',
    fontSize: 18,
    color: '#2F6BFF',
  },
  textPressed: {
    color: '#FFFFFF',
  },
});

export default HeroSection;