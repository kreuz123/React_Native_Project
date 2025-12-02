import { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function BookWithUsScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  const handleBooking = () => {
    console.log('Booking:', { name, email, phone, date, service, message });
    alert('Thank you! We will contact you soon to confirm your booking.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Book a Session</Text>
        <Text style={styles.subtitle}>Fill in the form below to schedule your retreat</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email *</Text>
        <TextInput
          style={styles.input}
          placeholder="your.email@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Phone Number *</Text>
        <TextInput
          style={styles.input}
          placeholder="+358 XX XXX XXXX"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Preferred Date *</Text>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/YYYY"
          value={date}
          onChangeText={setDate}
        />

        <Text style={styles.label}>Service Type *</Text>
        <View style={styles.serviceOptions}>
          <TouchableOpacity 
            style={[styles.serviceButton, service === 'group' && styles.serviceButtonActive]}
            onPress={() => setService('group')}
          >
            <Text style={[styles.serviceButtonText, service === 'group' && styles.serviceButtonTextActive]}>
              Group Retreat
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.serviceButton, service === 'individual' && styles.serviceButtonActive]}
            onPress={() => setService('individual')}
          >
            <Text style={[styles.serviceButtonText, service === 'individual' && styles.serviceButtonTextActive]}>
              Individual Session
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.serviceButton, service === 'workshop' && styles.serviceButtonActive]}
            onPress={() => setService('workshop')}
          >
            <Text style={[styles.serviceButtonText, service === 'workshop' && styles.serviceButtonTextActive]}>
              Workshop
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Additional Message</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Any special requirements or questions?"
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleBooking}>
          <Text style={styles.submitButtonText}>Submit Booking Request</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E7', 
  },
  header: {
    backgroundColor: '#34a853', 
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
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#efb2d0', // Pink border
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  serviceOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 10,
  },
  serviceButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#efb2d0', // Pink
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  serviceButtonActive: {
    backgroundColor: '#efb2d0', // Pink
  },
  serviceButtonText: {
    color: '#efb2d0', // Pink
    fontSize: 14,
    fontWeight: '600',
  },
  serviceButtonTextActive: {
    color: '#FFFFFF',
  },
  submitButton: {
    backgroundColor: '#34a853', // Green
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
