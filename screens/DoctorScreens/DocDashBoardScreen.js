import React, { useContext } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { colors, spacing, textStyles, layoutStyles, cardStyles } from '../screens/theme';
import { AppContext } from '../context/AppContext';

export default function DoctorDashboardScreen() {
  const { userData } = useContext(AppContext);

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <View style={cardStyles.container}>
          <Text style={textStyles.h2}>Welcome, Dr. {userData?.fullName || ''}!</Text>
          <Text style={textStyles.bodySmall}>You are logged in as a Doctor.</Text>
        </View>

        <View style={cardStyles.container}>
          <Text style={textStyles.h3}>Appointments</Text>
          <Text style={textStyles.bodySmall}>Manage your upcoming patient appointments.</Text>
        </View>

        <View style={cardStyles.container}>
          <Text style={textStyles.h3}>Clinic Info</Text>
          <Text style={textStyles.bodySmall}>Update your clinic details and availability.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
