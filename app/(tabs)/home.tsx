import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lush Re-treat</Text>
      <Text style={styles.subtitle}>
        Relax • Restore • Reconnect
      </Text>

      <TouchableOpacity
        style={styles.buttonPrimary}
        onPress={() => router.push('/(tabs)/book-with-us')}
      >
        <Text style={styles.buttonPrimaryText}>Book a Session</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => router.push('/(tabs)/what-we-do')}
      >
        <Text style={styles.buttonSecondaryText}>What We Do</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => router.push('/(tabs)/contact')}
      >
        <Text style={styles.buttonSecondaryText}>Contact Us</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF8E7', // Cream
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#34a853', // Green
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#34a853', 
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 15,
    width: '80%',
    alignItems: 'center',
  },
  buttonPrimaryText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  buttonSecondary: {
    backgroundColor: '#efb2d0', 
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 15,
    width: '80%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#efb2d0',
  },
  buttonSecondaryText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
