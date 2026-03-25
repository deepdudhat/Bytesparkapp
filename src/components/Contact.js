import React, { useState } from "react";
import {
     View,
     Text,
     StyleSheet,
     TextInput,
     TouchableOpacity,
     ScrollView,
     Alert,
     Pressable,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Clipboard from "@react-native-clipboard/clipboard"

const ContactScreen = () => {
     const [form, setForm] = useState({
          name: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
     });


     const [errors, setErrors] = useState({});

     const copyToClipboard = (text) => {
          Clipboard.setString(text);
          Alert.alert("Copied!", `${text} copied to clipboard`);
     };

     const validate = () => {
          let newErrors = {};

          if (!form.name) newErrors.name = "Name is required";
          if (!form.phone) newErrors.phone = "Phone is required";
          if (!form.email) newErrors.email = "Email is required";
          if (!form.message) newErrors.message = "Message is required";

          if (form.email && !/\S+@\S+\.\S+/.test(form.email)) {
               newErrors.email = "Invalid email";
          }

          if (form.phone && form.phone.length < 10) {
               newErrors.phone = "Invalid number";
          }

          setErrors(newErrors);
          return Object.keys(newErrors).length === 0;
     };

     const handleSubmit = () => {
          if (validate()) {
               Alert.alert("Success", "Message Sent!");
               Alert.alert("Success", "Message Sent!", [
                    {
                         text: "OK",
                         onPress: () => {
                              setForm({
                                   name: "",
                                   phone: "",
                                   email: "",
                                   subject: "",
                                   message: "",
                              });
                              setErrors({});
                              setFocusedInput(null);
                         },
                    },
               ]);
          }
     };

     return (
          <ScrollView contentContainerStyle={styles.container}>

               <Text style={styles.title}>Get in Touch</Text>
               <View style={styles.underline} />
               <Text style={styles.subtitle}>We'd love to hear from you.</Text>

               <View style={styles.cardContainer}>

                    <View style={styles.card}>
                         <TouchableOpacity
                              onPress={() => copyToClipboard("contact@bytespark.com")}
                         >
                              <Icon style={styles.copyicon} name="copy-outline" size={18} color="#2f66d0" />
                         </TouchableOpacity>
                         <Icon name="mail-outline" size={24} color="#2f66d0" />
                         <Text style={styles.cardTitle}>Email</Text>

                         <View style={styles.row}>
                              <Text style={styles.cardText}>contact@bytespark.com</Text>

                         </View>
                    </View>

                    <View style={styles.card}>
                         <TouchableOpacity
                              onPress={() => copyToClipboard("+919274941231")}
                         >
                              <Icon style={styles.copyicon} name="copy-outline" size={18} color="#2f66d0" />
                         </TouchableOpacity>
                         <Icon name="call-outline" size={24} color="#2f66d0" />
                         <Text style={styles.cardTitle}>Phone</Text>

                         <View style={styles.row}>
                              <Text style={styles.cardText}>+91 9274941231</Text>

                         </View>
                    </View>

               </View>

               <View style={styles.formContainer}>
                    <Text style={styles.formTitle}>Submit Your Query</Text>

                    <TextInput
                         placeholder="Your Name *"
                         placeholderTextColor="#9aa4b2"
                         style={styles.input}
                         value={form.name}
                         onChangeText={(text) => setForm({ ...form, name: text })}
                    />
                    {errors.name && <Text style={styles.error}>{errors.name}</Text>}

                    <TextInput
                         placeholder="Your Number *"
                         placeholderTextColor="#9aa4b2"
                         style={styles.input}
                         keyboardType="numeric"
                         value={form.phone}
                         onChangeText={(text) => setForm({ ...form, phone: text })}
                    />
                    {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

                    <TextInput
                         placeholder="Your Email *"
                         placeholderTextColor="#9aa4b2"
                         style={styles.input}
                         keyboardType="email-address"
                         value={form.email}
                         onChangeText={(text) => setForm({ ...form, email: text })}
                    />
                    {errors.email && <Text style={styles.error}>{errors.email}</Text>}

                    <TextInput
                         placeholder="Subject"
                         placeholderTextColor="#9aa4b2"
                         style={styles.input}
                         value={form.subject}
                         onChangeText={(text) => setForm({ ...form, subject: text })}
                    />

                    <TextInput
                         placeholder="Your Message *"
                         placeholderTextColor="#9aa4b2"
                         style={[styles.input, styles.textArea]}
                         multiline
                         value={form.message}
                         onChangeText={(text) => setForm({ ...form, message: text })}
                    />
                    {errors.message && <Text style={styles.error}>{errors.message}</Text>}

                    <Pressable
                         style={({ pressed }) => [
                              styles.button,
                              pressed ? styles.buttonPressed : styles.buttonDefault,
                         ]}
                         onPress={handleSubmit}
                    >
                         {({ pressed }) => (
                              <Text style={[styles.text, pressed && styles.textPressed]}>
                                   Send Message
                              </Text>
                         )}
                    </Pressable>
               </View>

          </ScrollView>
     );
};

const styles = StyleSheet.create({
     container: {
          padding: 20,
          backgroundColor: "#fff",
          alignItems: "center",
     },

     row: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 5,
     },

     error: {
          color: "red",
          fontSize: 14,
          marginBottom: 15,
          marginLeft: 5,
     },

     title: {
          fontSize: 28,
          fontWeight: "700",
          color: "#2f66d0",
          marginBottom: 8,
     },

     underline: {
          width: 50,
          height: 3,
          backgroundColor: "#2f66d0",
          marginVertical: 8,
          borderRadius: 2,
     },

     subtitle: {
          fontSize: 18,
          color: "#555",
          marginBottom: 25,
     },

     cardContainer: {
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          marginBottom: 25,
     },

     card: {
          width: "100%",
          backgroundColor: "#F0F9FF",
          padding: 20,
          borderRadius: 10,
          marginBottom: 15,
          alignItems: "center",
     },

     cardTitle: {
          fontSize: 18,
          fontWeight: "600",
          color: "#2f66d0",
          marginBottom: 5,
          position: "relative",
     },

     cardText: {
          fontSize: 14,
          color: "#555",
          textAlign: "center",
     },
     copyicon: {
          fontSize: 20,
          color: "#2f66d0",
          position: 'absolute',
          left: 120,
          top: 0,
     },

     formContainer: {
          width: "100%",
          backgroundColor: "#F0F9FF",
          borderRadius: 12,
          padding: 20,
     },

     formTitle: {
          textAlign: "center",
          fontSize: 24,
          fontWeight: "600",
          color: "#2f66d0",
          marginBottom: 20,
     },

     input: {
          backgroundColor: "#ffffff",
          borderRadius: 10,
          paddingHorizontal: 15,
          paddingVertical: 14,
          marginBottom: 12,
          fontSize: 14,
          borderWidth: 1,
          borderColor: "#dce3ee",
          color: "#333",
     },
     inputFocus: {
          borderColor: "#2f66d0",
          shadowColor: "#2f66d0",
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 3,
     },

     textArea: {
          height: 100,
          textAlignVertical: "top",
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
          fontSize: 16,
          color: '#2F6BFF',
     },
     textPressed: {
          color: '#FFFFFF',
     },

});
export default ContactScreen;