import React from "react";
import {
     View,
     Text,
     FlatList,
     StyleSheet,
     Pressable,
     Image,
     Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 32;

const SERVICES = [
     {
          id: "1",
          title: "Web Development",
          desc: "Custom websites and web applications built with modern technologies",
          image: require("../assets/services/web-dev.png"),
          tags: ["Responsive Design", "Modern Frameworks (React, Next.js)", "CMS Integration", "SEO Optimization"],
          tools: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL", "Tailwind CSS", "Styled Components", "GraphQL", "REST APIs"],
     },
     {
          id: "2",
          title: "App Development",
          desc: "Native and cross-platform mobile applications for iOS and Android",
          image: require("../assets/services/app-dev-home.png"),
          tags: ["iOS & Android Development", "Cross-Platform Solutions", "App Store Deployment", "Push Notifications"],
          tools: ["React Native", "Flutter", "Swift", "Kotlin", "Dart", "Firebase", "Redux", "SQLite", "Push Notifications", "App Store Connect"],
     },
     {
          id: "3",
          title: "Cloud Services",
          desc: "Scalable cloud infrastructure and deployment solutions",
          image: require("../assets/services/cloud-computing.png"),
          tags: ["Cloud Migration", "AWS/Azure/GCP Setup", "24/7 Monitoring", "Auto-scaling Configuration"],
          tools: ["AWS", "Microsoft Azure", "Google Cloud Platform", "Docker", "Kubernetes", "Terraform", "Jenkins", "CloudWatch", "CloudFormation", "Nginx"],
     },
     {
          id: "4",
          title: "AI/ML Services",
          desc: "Artificial Intelligence and Machine Learning solutions for business automation",
          image: require("../assets/services/ai-ml.png"),
          tags: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"],
          tools: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenAI GPT", "Hugging Face", "OpenCV", "Pandas", "NumPy", "Jupyter"],
     },
     {
          id: "5",
          title: "UI/UX Design",
          desc: "User-centered design solutions for exceptional digital experiences",
          image: require("../assets/services/ui-ux.png"),
          tags: ["User Research & Analysis", "Wireframing & Prototyping", "Interface Design", "User Testing"],
          tools: ["Figma", "Adobe XD", "Sketch", "Adobe Creative Suite", "Framer", "InVision", "Principle", "Zeplin", "Miro", "Hotjar"],
     },
     {
          id: "6",
          title: "SEO Optimization",
          desc: "Search Engine Optimization to improve visibility and rankings",
          image: require("../assets/services/seo.png"),
          tags: ["Keyword Research", "On-Page Optimization", "Technical SEO", "Link Building"],
          tools: ["Google Analytics", "Google Search Console", "SEMrush", "Ahrefs", "Moz", "Screaming Frog", "Google Tag Manager", "Yoast SEO", "Schema.org", "Google PageSpeed"],
     },
     {
          id: "7",
          title: "Digital Marketing",
          desc: "Comprehensive digital marketing strategies to grow your online presence",
          image: require("../assets/services/digital-marketing-big.png"),
          tags: ["Social Media Marketing", "Content Marketing", "PPC Campaigns", "Email Marketing"],
          tools: ["Facebook Ads", "Google Ads", "Mailchimp", "HubSpot", "Buffer", "Hootsuite", "Canva", "Google Analytics", "WordPress", "Adobe Creative Suite"],
     },
];

const Tag = ({ label }) => (
     <View style={styles.tag}>
          <Text style={styles.tagText}>{label}</Text>
     </View>
);

const ServiceCard = ({ item }) => {
     return (
          <Pressable
               style={({ pressed }) => [
                    styles.card,
                    pressed && styles.cardActive,
               ]}
          >
               <Image
                    source={item.image}
                    style={styles.image}
                    resizeMode="contain"
               />
               <Text style={styles.title}>{item.title}</Text>


               <Text style={styles.desc}>{item.desc}</Text>


               <View style={styles.tagWrap}>
                    {item.tags.map((tag, i) => (
                         <Tag key={i} label={tag} />
                    ))}
               </View>


               <Text style={styles.subTitle}>Technologies & Tools</Text>


               <View style={styles.tagWrap}>
                    {item.tools.map((tool, i) => (
                         <Tag key={i} label={tool} />
                    ))}
               </View>
          </Pressable>
     );
};

export default function ServicesScreen() {
     return (
          <View style={styles.container}>
               <Text style={styles.heading}>Our Services</Text>
               <View style={styles.indicator} />
               <View style={styles.textContainer}>
                    <Text style={styles.paragraph}>
                         Transforming ideas into digital reality with cutting-edge solutions tailored to your business needs.
                    </Text>
               </View>
               <FlatList
                    data={SERVICES}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ServiceCard item={item} />}
                    numColumns={1}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
               />
          </View>
     );
}


const styles = StyleSheet.create({
     container: {
          flex: 1,
          backgroundColor: "#F5F7FB",
          padding: 16,
     },

     heading: {
          textAlign: "center",
          fontSize: 40,
          fontWeight: "700",
          color: "#3b5bdb",
          marginBottom: 15,
     },
     indicator: {
          width: 60,
          height: 3,
          backgroundColor: "#3b82f6",
          alignSelf: "center",
          borderRadius: 10,
          marginBottom: 15,
     },
     textContainer: {
          flex: 1,
          paddingRight: width > 768 ? 30 : 0,
          marginBottom: 30,
     },
     paragraph: {
          fontSize: 18,
          lineHeight: 22,
          color: "#333",
          marginBottom: 12,
          textAlign: "center",
          paddingHorizontal: 20,
     },

     card: {
          width: CARD_WIDTH,
          alignSelf: "center",
          backgroundColor: "#F4F7FF",
          borderRadius: 16,
          padding: 16,
          marginBottom: 16,
          borderWidth: 1,
          borderColor: "#D6E0FF",
     },

     cardActive: {
          backgroundColor: "#EEF3FF",
          borderColor: "#2F5BFF",
          transform: [{ scale: 0.98 }],
     },

     image: {
          width: "100%",
          height: 300,
          marginBottom: 10,
     },

     title: {
          fontSize: 20,
          fontWeight: "700",
          color: "#2F5BFF",
          marginBottom: 6,
     },

     desc: {
          fontSize: 14,
          color: "#6B7280",
          marginBottom: 10,
     },

     subTitle: {
          fontSize: 18,
          fontWeight: "600",
          marginTop: 8,
          marginBottom: 6,
          color: "#374151",
     },

     tagWrap: {
          flexDirection: "row",
          flexWrap: "wrap",
     },

     tag: {
          borderWidth: 1,
          borderColor: "#AFC4FF",
          backgroundColor: "#EAF0FF",
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 20,
          marginRight: 6,
          marginBottom: 6,
     },

     tagActive: {
          backgroundColor: "#2F5BFF",
          borderColor: "#2F5BFF",
     },

     tagText: {
          fontSize: 14,
          color: "#2F5BFF",
          fontWeight: "500",
     },

     tagTextActive: {
          color: "#FFFFFF",
     },
});