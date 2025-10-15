import React, { useState, useContext } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, ActivityIndicator, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { auth, db } from '../../firebaseConfig';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { colors, textStyles, inputStyles, layoutStyles, buttonStyles, spacing } from '../../screens/theme';
import { GlobalContext } from '../context/AuthContext';

export default function DoctorFormScreen({ navigation }) {
  const { userRole } = useContext(GlobalContext);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    specialization: '',
    licenseNumber: '',
    yearsOfExperience: '',
    clinicAddress: '',
    clinicPlaceId: '',
    lat: null,
    lng: null,
  });

  const [focusedField, setFocusedField] = useState(null);
  const [isSpecialist, setIsSpecialist] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  const validateFields = () => {
    const { fullName, email, specialization, licenseNumber, yearsOfExperience, clinicAddress } = formData;
    if (!fullName || !email || !specialization || !licenseNumber || !yearsOfExperience || !clinicAddress) {
      Alert.alert('Missing Info', 'Please fill in all required fields.');
      return false;
    }
    if (isNaN(yearsOfExperience) || yearsOfExperience < 0) {
      Alert.alert('Invalid Input', 'Years of experience must be a valid number.');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateFields()) return;
    setLoading(true);

    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Not authenticated');

      await setDoc(doc(db, 'doctors', user.uid), {
        ...formData,
        uid: user.uid,
        role: userRole || 'Doctor',
        doctorType: isSpecialist ? 'Specialist' : 'General Practitioner',
        createdAt: serverTimestamp(),
      });

      Alert.alert('Success', 'Doctor information saved!');
      navigation.navigate('HomeScreen');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save doctor info.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={layoutStyles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
        <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
          <Text style={textStyles.h1}>Doctor Info</Text>

          <TextInput
            placeholder="Full Name"
            value={formData.fullName}
            onChangeText={text => handleChange('fullName', text)}
            style={[inputStyles.input, { borderColor: focusedField === 'fullName' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('fullName')}
            onBlur={() => setFocusedField(null)}
          />

          <TextInput
            placeholder="Email"
            value={formData.email}
            onChangeText={text => handleChange('email', text)}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[inputStyles.input, { borderColor: focusedField === 'email' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
          />

          {/* Doctor Type */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md }}>
            <Text style={textStyles.label}>General Practitioner</Text>
            <Switch
              value={isSpecialist}
              onValueChange={setIsSpecialist}
              trackColor={{ false: '#ccc', true: colors.primary.main }}
              thumbColor={isSpecialist ? colors.secondary.main : '#f4f3f4'}
              style={{ marginHorizontal: 10 }}
            />
            <Text style={textStyles.label}>Specialist</Text>
          </View>

          <TextInput
            placeholder="Specialization"
            value={formData.specialization}
            onChangeText={text => handleChange('specialization', text)}
            style={[inputStyles.input, { borderColor: focusedField === 'specialization' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('specialization')}
            onBlur={() => setFocusedField(null)}
          />

          <TextInput
            placeholder="License Number"
            value={formData.licenseNumber}
            onChangeText={text => handleChange('licenseNumber', text)}
            style={[inputStyles.input, { borderColor: focusedField === 'licenseNumber' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('licenseNumber')}
            onBlur={() => setFocusedField(null)}
          />

          <TextInput
            placeholder="Years of Experience"
            value={formData.yearsOfExperience}
            onChangeText={text => handleChange('yearsOfExperience', text)}
            keyboardType="numeric"
            style={[inputStyles.input, { borderColor: focusedField === 'yearsOfExperience' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('yearsOfExperience')}
            onBlur={() => setFocusedField(null)}
          />

          {/* Clinic Address with Google Places */}
          <GooglePlacesAutocomplete
            placeholder="Clinic Address"
            fetchDetails
            minLength={2}
            onPress={(data, details = null) => {
              handleChange('clinicAddress', data.description);
              handleChange('clinicPlaceId', data.place_id);
              if (details?.geometry?.location) {
                handleChange('lat', details.geometry.location.lat);
                handleChange('lng', details.geometry.location.lng);
              }
            }}
            query={{
              key: process.env.EXPO_PUBLIC_GOOGLE_API_KEY,
              language: 'en',
              types: 'address',
            }}
            styles={{
              textInput: inputStyles.input,
              container: { flex: 0, marginBottom: spacing.md },
              listView: { backgroundColor: colors.neutral.white },
            }}
          />

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={loading}
            style={[buttonStyles.base, buttonStyles.primary, { marginTop: spacing.lg }]}
          >
            {loading ? <ActivityIndicator color={colors.neutral.white} /> : <Text style={buttonStyles.primaryText}>Submit</Text>}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
