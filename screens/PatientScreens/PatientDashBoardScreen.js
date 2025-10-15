import React, { useContext } from 'react';
import { View, Text, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing, textStyles, layoutStyles, cardStyles } from '../screens/theme';
import { AppContext } from '../context/AppContext';

export default function PatientDashboardScreen() {
  const { userData } = useContext(AppContext);

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <View style={cardStyles.container}>
          <Text style={textStyles.h2}>Welcome, {userData?.fullName || 'Patient'}!</Text>
          <Text style={textStyles.bodySmall}>You are logged in as a Patient.</Text>
        </View>

        <View style={cardStyles.container}>
          <Text style={textStyles.h3}>Your Appointments</Text>
          <Text style={textStyles.bodySmall}>Check upcoming appointments and past visits.</Text>
        </View>

        <View style={cardStyles.container}>
          <Text style={textStyles.h3}>Medical Records</Text>
          <Text style={textStyles.bodySmall}>Access your health data and documents.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
