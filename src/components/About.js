import React from "react";
import { View, Text, StyleSheet, Image, Pressable, Dimensions } from "react-native";
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get("window");

const AboutSection = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>About Us</Text>

      <View style={styles.row}>

        <View style={styles.textContainer}>
          <Text style={styles.paragraph}>
            Byte Spark is your digital innovation partner — creating scalable,
            data-driven, and user-focused solutions.
          </Text>

          <Text style={styles.paragraph}>
            Our multidisciplinary team of creators and engineers ensures every
            project blends innovation, functionality, and performance.
          </Text>

          <Text style={styles.paragraph}>
            Our mission is to bridge creativity with technology — empowering
            brands to lead in the digital era.
          </Text>

          <Text style={styles.highlight}>
            ⚡ Let’s turn your vision into reality together.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed ? styles.buttonPressed : styles.buttonDefault,
            ]}
            onPress={() => navigation.navigate('About')}
          >
            {({ pressed }) => (
              <Text style={[styles.text, pressed && styles.textPressed]}>
                Learn More
              </Text>
            )}
          </Pressable>
        </View>

        <View style={styles.imageCard}>
          <Image
            source={require("./../assets/about-sec/about-page.jpg")}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
};

export default AboutSection;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f6f8",
    paddingVertical: 25,
    paddingHorizontal: 30,
  },

  heading: {
    textAlign: "center",
    fontSize: 40,
    fontWeight: "700",
    color: "#3b5bdb",
    marginBottom: 25,
  },

  row: {
    flexDirection: width > 768 ? "row" : "column",
    alignItems: "center",
    justifyContent: "space-between",
  },

  textContainer: {
    flex: 1,
    paddingRight: width > 768 ? 30 : 0,
  },

  paragraph: {
    fontSize: 18,
    lineHeight: 22,
    color: "#333",
    marginBottom: 12,
  },

  highlight: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
    marginTop: 10,
    marginBottom: 20,
  },

  button: {
    width: 200,
    marginHorizontal: "auto",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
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

  image: {
    width: width * 0.9 - 30,
    height: 250,
  },

  imageCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 0,
    marginTop: width > 768 ? 0 : 25,

  },

});