import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to</Text>
        <Text style={styles.brandName}>Lush Re-treat</Text>
        <Text style={styles.tagline}>Relax • Restore • Reconnect</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.buttonPrimary}
            onPress={() => router.push('/sign-in')}
          >
            <Text style={styles.buttonPrimaryText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonSecondary}
            onPress={() => router.push('/sign-up')}
          >
            <Text style={styles.buttonSecondaryText}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonGuest}
            onPress={() => router.push('/(tabs)/home')}
          >
            <Text style={styles.buttonGuestText}>Continue as Guest</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E7', 
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: '#666',
    marginBottom: 10,
  },
  brandName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#34a853', 
    marginBottom: 10,
  },
  tagline: {
    fontSize: 18,
    color: '#666',
    marginBottom: 60,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#34a853', 
    paddingVertical: 15,
    paddingHorizontal: 60,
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
    paddingHorizontal: 60,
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
  buttonGuest: {
    paddingVertical: 15,
    paddingHorizontal: 60,
    marginTop: 10,
  },
  buttonGuestText: {
    color: '#666',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
