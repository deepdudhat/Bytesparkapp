import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const services = [
  {
    title: "Web Development",
    image: require("../assets/services/web-dev.png"),
  },
  {
    title: "App Development",
    image: require("../assets/services/app-dev-home.png"),
  },
  {
    title: "Cloud Services",
    image: require("../assets/services/cloud-computing.png"),
  },
  {
    title: "AI/ML Services",
    image: require("../assets/services/ai-ml.png"),
  },
  {
    title: "UI/UX Design",
    image: require("../assets/services/ui-ux.png"),
  },
  {
    title: "SEO Optimisation",
    image: require("../assets/services/seo.png"),
  },
  {
    title: "Digital Marketing",
    image: require("../assets/services/digital-marketing-big.png"),
  },
];

const ServicesSection = () => {
  return (
    <View style={styles.container}>
      <View style={styles.indicator} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {services.map((item, index) => (
          <View key={index} style={styles.card}>
            <Image source={item.image} style={styles.image} resizeMode="contain" />
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.underline} />
          </View>
        ))}
      </ScrollView>

      <View style={styles.indicator} />
    </View>
  );
};

export default ServicesSection;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
    paddingVertical: 25,
  },
  
  indicator: {
    width: 60,
    height: 3,
    backgroundColor: "#3b82f6",
    alignSelf: "center",
    borderRadius: 10,
    marginVertical: 15,
  },

  scrollContainer: {
    padding: 20,
  },

  card: {
    width: width * 0.65,
    maxWidth: 260,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginRight: 20,
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 140,
    marginBottom: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2563eb",
  },

  underline: {
    marginTop: 8,
    width: 40,
    height: 3,
    backgroundColor: "#2563eb",
    borderRadius: 10,
  },
});