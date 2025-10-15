import React, { useState } from 'react';
import { 
  SafeAreaView,
  KeyboardAvoidingView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  Alert 
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from '../../firebaseConfig';
import { 
  colors, 
  buttonStyles, 
  spacing, 
  inputStyles, 
  textStyles, 
  layoutStyles 
} from '../../screens/theme';
import { doc, setDoc } from 'firebase/firestore';

export default function PharmacyFormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    pharmacyName: '',
    registrationNumber: '',
    address: '',
    phone: '',
    email: '',
  });

  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    const { pharmacyName, registrationNumber, address, phone, email } = formData;

    if (!pharmacyName || !registrationNumber || !address || !phone || !email) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    try {
      setLoading(true);
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      await setDoc(doc(db, 'pharmacies', user.uid), {
        ...formData,
        uid: user.uid,
        createdAt: new Date(),
      });

      Alert.alert('Success', 'Pharmacy information saved successfully!');
      navigation.navigate('HomeScreen');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save information.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={layoutStyles.container}>
      <KeyboardAvoidingView
        style={layoutStyles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
        <ScrollView contentContainerStyle={layoutStyles.scrollContainer}>
          <Text style={textStyles.h1}>Pharmacy Information</Text>

          {/* Pharmacy Name */}
          <View style={[
            inputStyles.container,
            focusedField === 'pharmacyName' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="business-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Pharmacy Name"
              style={inputStyles.input}
              value={formData.pharmacyName}
              onChangeText={text => handleChange('pharmacyName', text)}
              onFocus={() => setFocusedField('pharmacyName')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Registration Number */}
          <View style={[
            inputStyles.container,
            focusedField === 'registrationNumber' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="id-card-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Registration Number"
              style={inputStyles.input}
              value={formData.registrationNumber}
              onChangeText={text => handleChange('registrationNumber', text)}
              onFocus={() => setFocusedField('registrationNumber')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Address */}
          <View style={[
            inputStyles.container,
            focusedField === 'address' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="location-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Address"
              style={inputStyles.input}
              value={formData.address}
              onChangeText={text => handleChange('address', text)}
              onFocus={() => setFocusedField('address')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Phone Number */}
          <View style={[
            inputStyles.container,
            focusedField === 'phone' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="call-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Phone Number"
              keyboardType="phone-pad"
              style={inputStyles.input}
              value={formData.phone}
              onChangeText={text => handleChange('phone', text)}
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Email */}
          <View style={[
            inputStyles.container,
            focusedField === 'email' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="mail-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Email Address"
              keyboardType="email-address"
              style={inputStyles.input}
              value={formData.email}
              onChangeText={text => handleChange('email', text)}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[buttonStyles.base, buttonStyles.primary, { marginTop: spacing.xl }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={buttonStyles.primaryText}>
              {loading ? 'Submitting...' : 'Submit'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
