import React, { useState, useContext } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { auth, db } from '../../firebaseConfig';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { colors, textStyles, inputStyles, layoutStyles, buttonStyles, spacing } from '../../screens/theme';
import { GlobalContext } from '../context/AuthContext';

export default function PatientFormScreen({ navigation }) {
  const { userRole } = useContext(GlobalContext); // current logged-in role
  const [formData, setFormData] = useState({
    fullName: '',
    idNumber: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    placeId: '',
    lat: null,
    lng: null,
    phone: '',
    medicalAid: '',
  });

  const [focusedField, setFocusedField] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => setFormData(prev => ({ ...prev, [key]: value }));

  const handleSubmit = async () => {
    const { fullName, idNumber, dateOfBirth, gender, address, phone } = formData;
    if (!fullName || !idNumber || !dateOfBirth || !gender || !address || !phone) {
      Alert.alert('Missing Info', 'Please fill in all required fields.');
      return;
    }

    try {
      setLoading(true);
      const user = auth.currentUser;
      if (!user) throw new Error('Not authenticated');

      await setDoc(doc(db, 'patients', user.uid), {
        ...formData,
        uid: user.uid,
        role: userRole || 'Patient',
        createdAt: serverTimestamp(),
      });

      Alert.alert('Success', 'Patient information saved!');
      navigation.navigate('HomeScreen');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save patient info.');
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
          <Text style={textStyles.h1}>Patient Info</Text>

          {/* Full Name */}
          <TextInput
            placeholder="Full Name"
            value={formData.fullName}
            onChangeText={text => handleChange('fullName', text)}
            style={[inputStyles.input, { borderColor: focusedField === 'fullName' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('fullName')}
            onBlur={() => setFocusedField(null)}
          />

          {/* ID Number */}
          <TextInput
            placeholder="ID / Passport Number"
            value={formData.idNumber}
            onChangeText={text => handleChange('idNumber', text)}
            keyboardType="number-pad"
            style={[inputStyles.input, { borderColor: focusedField === 'idNumber' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('idNumber')}
            onBlur={() => setFocusedField(null)}
          />

          {/* Address with Google Places */}
          <GooglePlacesAutocomplete
            placeholder="Address"
            fetchDetails
            minLength={2}
            onPress={(data, details = null) => {
              handleChange('address', data.description);
              handleChange('placeId', data.place_id);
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

          {/* Phone */}
          <TextInput
            placeholder="Phone Number"
            value={formData.phone}
            onChangeText={text => handleChange('phone', text)}
            keyboardType="phone-pad"
            style={[inputStyles.input, { borderColor: focusedField === 'phone' ? colors.primary.main : colors.neutral.light }]}
            onFocus={() => setFocusedField('phone')}
            onBlur={() => setFocusedField(null)}
          />

          {/* Submit */}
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
import React, { useState } from 'react';
import { 
  SafeAreaView,
  KeyboardAvoidingView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  Alert,
  ActivityIndicator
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
  layoutStyles, 
  utilityStyles 
} from '../../screens/theme';
import { doc, setDoc } from 'firebase/firestore';

export default function PatientFormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    fullName: '',
    idNumber: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    phone: '',
    medicalAid: '',
  });

  const [focusedField, setFocusedField] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    const { fullName, idNumber, dateOfBirth, gender, address, phone } = formData;
    if (!fullName || !idNumber || !dateOfBirth || !gender || !address || !phone) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }

    try {
      setLoading(true);
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      await setDoc(doc(db, 'patients', user.uid), {
        ...formData,
        uid: user.uid,
        createdAt: new Date(),
      });

      Alert.alert('Success', 'Patient information saved successfully!');
      navigation.navigate('HomeScreen');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save patient details.');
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
          <Text style={textStyles.h1}>Patient Information</Text>
          <Text style={[textStyles.subtitle, { marginBottom: spacing['2xl'] }]}>
            Please complete your patient profile below.
          </Text>

          {/* Full Name */}
          <View style={[
            inputStyles.container,
            focusedField === 'fullName' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="person-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Full Name"
              style={inputStyles.input}
              value={formData.fullName}
              onChangeText={text => handleChange('fullName', text)}
              onFocus={() => setFocusedField('fullName')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* ID Number */}
          <View style={[
            inputStyles.container,
            focusedField === 'idNumber' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="card-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="ID / Passport Number"
              style={inputStyles.input}
              keyboardType="number-pad"
              value={formData.idNumber}
              onChangeText={text => handleChange('idNumber', text)}
              onFocus={() => setFocusedField('idNumber')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Date of Birth */}
          <View style={[
            inputStyles.container,
            focusedField === 'dateOfBirth' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="calendar-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Date of Birth (YYYY-MM-DD)"
              style={inputStyles.input}
              value={formData.dateOfBirth}
              onChangeText={text => handleChange('dateOfBirth', text)}
              onFocus={() => setFocusedField('dateOfBirth')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Gender */}
          <View style={[
            inputStyles.container,
            focusedField === 'gender' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="male-female-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Gender (Male / Female / Other)"
              style={inputStyles.input}
              value={formData.gender}
              onChangeText={text => handleChange('gender', text)}
              onFocus={() => setFocusedField('gender')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Address */}
          <View style={[
            inputStyles.container,
            focusedField === 'address' && inputStyles.containerFocused,
            { height: 100, alignItems: 'flex-start' },
          ]}>
            <Ionicons name="home-outline" size={20} color={colors.primary.main} style={[inputStyles.icon, { marginTop: spacing.sm }]} />
            <TextInput
              placeholder="Full Address"
              style={[inputStyles.input, { height: '100%', textAlignVertical: 'top' }]}
              multiline
              numberOfLines={3}
              value={formData.address}
              onChangeText={text => handleChange('address', text)}
              onFocus={() => setFocusedField('address')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Phone */}
          <View style={[
            inputStyles.container,
            focusedField === 'phone' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="call-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Phone Number"
              style={inputStyles.input}
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={text => handleChange('phone', text)}
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Medical Aid */}
          <View style={[
            inputStyles.container,
            focusedField === 'medicalAid' && inputStyles.containerFocused,
          ]}>
            <Ionicons name="medkit-outline" size={20} color={colors.primary.main} style={inputStyles.icon} />
            <TextInput
              placeholder="Medical Aid (Optional)"
              style={inputStyles.input}
              value={formData.medicalAid}
              onChangeText={text => handleChange('medicalAid', text)}
              onFocus={() => setFocusedField('medicalAid')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[buttonStyles.base, buttonStyles.primary, { marginTop: spacing['2xl'] }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.neutral.white} />
            ) : (
              <Text style={buttonStyles.primaryText}>Submit</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
