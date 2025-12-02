import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function WhatWeDoScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>What We Do</Text>
        <Text style={styles.subtitle}>Discover our wellness services</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Small Group Retreats</Text>
          <Text style={styles.description}>
            Experience transformative wellness in an intimate group setting. Our small group 
            retreats provide a supportive environment where you can connect with like-minded 
            individuals while focusing on your personal growth and wellbeing.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Individual Sessions</Text>
          <Text style={styles.description}>
            Personalized one-on-one sessions tailored to your unique needs. We work with you 
            to create a customized wellness journey that addresses your specific goals for 
            relaxation, body awareness, and emotional balance.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Workshops</Text>
          <Text style={styles.description}>
            Join our engaging workshops to learn practical techniques for stress management, 
            mindfulness, and holistic wellbeing. Each workshop is designed to provide you with 
            tools you can use in your daily life.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Focus</Text>
          <Text style={styles.description}>
            At Lush Re-treat, we specialize in three core areas:
          </Text>
          <Text style={styles.bulletPoint}>• Relaxation and stress relief</Text>
          <Text style={styles.bulletPoint}>• Body awareness and movement</Text>
          <Text style={styles.bulletPoint}>• Emotional wellbeing and balance</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E7', // Cream
  },
  header: {
    backgroundColor: '#34a853', // Green
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#34a853', // Green
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 15,
    color: '#efb2d0', // Pink
    lineHeight: 24,
    marginLeft: 10,
  },
});
