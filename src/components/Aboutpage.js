import React, { useState } from "react";
import {
     View,
     Text,
     StyleSheet,
     ScrollView,
     Pressable,
} from "react-native";
import LinearGradient from 'react-native-linear-gradient';


const Card = ({ title, desc }) => {
     const [pressed, setPressed] = useState(false);

     return (
          <Pressable
               onPressIn={() => setPressed(true)}
               onPressOut={() => setPressed(false)}
               style={[styles.card, pressed && styles.cardPressed]}
          >
               <Text style={styles.cardTitle}>{title}</Text>
               <Text style={styles.cardDesc}>{desc}</Text>
          </Pressable>
     );
};

const ProcessItem = ({ number, title, desc }) => (
     <View style={styles.processItem}>
          <View style={styles.circle}>
               <Text style={styles.circleText}>{number}</Text>
          </View>
          <Text style={styles.processTitle}>{title}</Text>
          <Text style={styles.processDesc}>{desc}</Text>
     </View>
);

const TeamCard = ({ name, role }) => {
     const [pressed, setPressed] = useState(false);

     return (
          <Pressable
               onPressIn={() => setPressed(true)}
               onPressOut={() => setPressed(false)}
               style={[styles.teamCard, pressed && styles.cardPressed]}
          >
               <Text style={styles.teamName}>{name}</Text>
               <Text style={styles.teamRole}>{role}</Text>
          </Pressable>
     );
};

export default function AboutScreen() {
     return (
          <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

               <View style={styles.hero}>
                    <Text style={styles.heading}>Innovating Digital Solutions</Text>
                    <LinearGradient
                         colors={["transparent", "rgb(37, 99, 235)", "transparent"]}
                         start={{ x: 1, y: 0 }}
                         end={{ x: 0, y: 0 }}
                         style={{ width: '100%', height: 3, marginBottom: 20 }}>
                    </LinearGradient>
                    <View style={styles.subBox}>
                         <Text style={styles.subText}>
                              We're a team of passionate developers and designers crafting the
                              future of web experiences. Our fresh perspective and cutting-edge
                              approach help businesses establish their digital presence.
                         </Text>
                    </View>
               </View>

               <LinearGradient
                    colors={["transparent", "rgb(37, 99, 235)", "transparent"]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 0 }}
                    style={{ width: 100, marginHorizontal: "auto", height: 3, marginBottom: 20 }}>
               </LinearGradient>

               <Text style={styles.sectionTitle}>Our Core Values</Text>

               <View style={styles.row}>
                    <Card
                         title="Innovation"
                         desc="Pushing boundaries with cutting-edge technologies and creative solutions."
                    />
                    <Card
                         title="Excellence"
                         desc="Committed to delivering pixel-perfect designs and flawless code."
                    />
                    <Card
                         title="Collaboration"
                         desc="Working closely with clients to bring ideas into reality."
                    />
               </View>

               <View style={styles.processContainer}>
                    <Text style={styles.sectionTitle}>Our Process</Text>

                    <View style={styles.processRow}>
                         <ProcessItem
                              number="1"
                              title="Discovery"
                              desc="Understand your business and goals."
                         />
                         <ProcessItem
                              number="2"
                              title="Design"
                              desc="Craft modern and user-friendly UI."
                         />
                         <ProcessItem
                              number="3"
                              title="Development"
                              desc="Build scalable and robust solutions."
                         />
                         <ProcessItem
                              number="4"
                              title="Launch"
                              desc="Deploy and optimize continuously."
                         />
                    </View>
               </View>

               <Text style={styles.sectionTitle}>Meet Our Team</Text>

               <View style={styles.row}>
                    <TeamCard name="Prasham Shah" role="Developer" />
                    <TeamCard name="Akshat Bhayani" role="Developer" />
                    <TeamCard name="Devam Shanishchara" role="Lead QA" />
               </View>

          </ScrollView>
     );
}

const styles = StyleSheet.create({
     container: {
          flex: 1,
          backgroundColor: "#f6f8fc",
          paddingHorizontal: 30,
     },

     hero: {
          alignItems: "center",
          marginTop: 40,
          marginBottom: 40,
     },

     heading: {
          fontFamily: "Segoe UI",
          fontSize: 28,
          fontWeight: "700",
          color: "#3b6fd8",
          textAlign: "center",
          marginBottom: 20,
     },

     subBox: {
          backgroundColor: "#ffffff",
          padding: 16,
          borderRadius: 10,
          width: "90%",
          elevation: 3,
     },

     subText: {
          textAlign: "center",
          color: "#555",
          fontSize: 16,
          lineHeight: 20,
     },

     sectionTitle: {
          textAlign: "center",
          fontSize: 28,
          fontWeight: "600",
          color: "#3b6fd8",
          marginVertical: 20,
     },

     indicator: {
          width: 60,
          height: 3,
          backgroundColor: "#3b82f6",
          alignSelf: "center",
          borderRadius: 10,
          marginVertical: 15,
     },

     row: {
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          marginBottom: 30,
     },

     card: {
          width: "100%",
          backgroundColor: "#fff",
          padding: 14,
          marginBottom: 15,
          borderRadius: 12,
          elevation: 3,
     },

     cardPressed: {
          transform: [{ scale: 0.97 }],
          backgroundColor: "#eaf0fd",
          opacity: 0.9,
     },

     cardTitle: {
          fontSize: 18,
          fontWeight: "600",
          color: "#3b6fd8",
          marginBottom: 6,
     },

     cardDesc: {
          fontSize: 14,
          color: "#666",
          lineHeight: 16,
     },

     processContainer: {
          backgroundColor: "#eef3ff",
          borderRadius: 16,
          padding: 20,
          marginBottom: 30,
     },

     processRow: {
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
     },

     processItem: {
          paddingVertical: 10,
          alignItems: "center",
          width: "100%",
     },

     circle: {
          width: 34,
          height: 34,
          borderRadius: 20,
          backgroundColor: "#3b6fd8",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 8,
     },

     circleText: {
          color: "#fff",
          fontWeight: "600",
     },

     processTitle: {
          fontSize: 18,
          fontWeight: "600",
          color: "#3b6fd8",
     },

     processDesc: {
          fontSize: 14,
          color: "#666",
          textAlign: "center",
     },

     teamCard: {
          width: "100%",
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 12,
          alignItems: "center",
          elevation: 3,
          marginBottom: 15,
     },

     teamName: {
          fontSize: 20,
          fontWeight: "600",
          color: "#3b6fd8",
     },

     teamRole: {
          fontSize: 18,
          color: "#666",
     },
});