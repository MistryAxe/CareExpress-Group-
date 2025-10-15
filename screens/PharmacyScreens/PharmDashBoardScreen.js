import React, { useContext } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { colors, spacing, textStyles, layoutStyles, cardStyles } from '../screens/theme';
import { AppContext } from '../context/AppContext';

export default function PharmacyDashboardScreen() {
  const { userData } = useContext(AppContext);

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <View style={cardStyles.container}>
          <Text style={textStyles.h2}>{userData?.fullName || 'Pharmacy'}</Text>
          <Text style={textStyles.bodySmall}>You are logged in as a Pharmacy.</Text>
        </View>

        <View style={cardStyles.container}>
          <Text style={textStyles.h3}>Orders</Text>
          <Text style={textStyles.bodySmall}>Manage prescription orders and inventory.</Text>
        </View>

        <View style={cardStyles.container}>
          <Text style={textStyles.h3}>Inventory</Text>
          <Text style={textStyles.bodySmall}>Keep track of your medicine stock levels.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
