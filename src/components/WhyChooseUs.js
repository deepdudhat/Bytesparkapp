import React from "react";
import { View, Text, StyleSheet, FlatList, Dimensions } from "react-native";
import Icon from "react-native-vector-icons/Feather";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

const data = [
  {
    id: "1",
    title: "Tech Expertise",
    description:
      "AI. Data. Full-Stack. We build smart, high-performance tech that delivers results.",
    icon: "cpu",
  },
  {
    id: "2",
    title: "Flexible Models",
    description:
      "Hire us your way — consulting, contracts, or full delivery. We fit your workflow.",
    icon: "refresh-cw",
  },
  {
    id: "3",
    title: "Scalable Results",
    description:
      "Built to grow with you — innovative, future-ready, and built for scale.",
    icon: "trending-up",
  },
  {
    id: "4",
    title: "Trusted Partner",
    description:
      "Reliable. Consistent. Always on time. That’s how we earn your trust.",
    icon: "lock",
  },
];

const WhyChooseUs = () => {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Icon name={item.icon} size={20} color="#2563EB" />
      </View>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.topLine} />
      <Text style={styles.heading}>Why Choose Us</Text>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ marginTop: 24 }}
      />
    </View>
  );
};

export default WhyChooseUs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 30,
  },

  topLine: {
    width: 50,
    height: 4,
    backgroundColor: "#2563EB",
    alignSelf: "center",
    borderRadius: 2,
    marginBottom: 12,
  },

  heading: {
    textAlign: "center",
    fontSize: 40,
    fontWeight: "700",
    color: "#3b5bdb",
  },

  card: {
    width: CARD_WIDTH,
    backgroundColor: "#E5EDF7",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2563EB",
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 18,
  },
});