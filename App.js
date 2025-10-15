import React, { useContext } from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { enableLegacyWebImplementation } from 'react-native-gesture-handler';
import { View, Text, Image, StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../screens/theme';
import { AppContext } from '../context/AppContext';

// Dashboard screens
// Doctor Account
import DoctorDashboardScreen from '../screens/DoctorScreens/DoctorDashboardScreen';
import DoctorNotificationScreen from '../screens/DoctorScreens/DoctorNotificationScreen';
import DocSettingsScreen from '../screens/DoctorScreens/DocSettingsScreen';

//Patient Account
import PatientDashboardScreen from '../screens/PatientScreens/PatientDashboardScreen';
import PatientNotifications from '../screens/PatientScreens/PatientNotifications';
import PatientSettingsScreen from '../screens/PatientScreens/PatientSettingsScreen';

//Pharmacy Account
import PharmacyDashboardScreen from '../screens/PharmacyScreens/PharmacyDashboardScreen';
import MedicationScreen from '../screens/PharmacyScreens/MedicationScreen';
import PharmacySettingsScreen from '../screens/PharmacyScreens/PharmacySettingsScreen';

// Auth Screens
import LoginScreen from './screens/AuthScreens/LoginScreen';
import RegistrationScreen from './screens/AuthScreens/RegistrationScreen';
import ResetPasswordScreen from './screens/AuthScreens/ResetPasswordScreen';
import DoctorFormScreen from './screens/AuthScreens/FormScreens/DoctorFormScreen';
import PatientFormScreen from './screens/AuthScreens/FormScreens/PatientFormScreen';
import PharmacyFormScreen from './screens/AuthScreens/FormScreens/PharmacyFormScreen';

enableLegacyWebImplementation(true);
const Tab = createMaterialTopTabNavigator();
const Stack =createNativeStackNavigator();

export default function DashboardTabs() {
  const { userData } = useContext(AppContext);

  // Select the correct dashboard based on role
  let HomeComponent;
  if (userData?.role === 'Patient') HomeComponent = PatientDashboardScreen;
  else if (userData?.role === 'Doctor') HomeComponent = DoctorDashboardScreen;
  else if (userData?.role === 'Pharmacy') HomeComponent = PharmacyDashboardScreen;
  else HomeComponent = PatientDashboardScreen;

  return (
    <View style={{ flex: 1 }}>
      {/* Top Header */}
      <View style={styles.header}>
        <Image
          source={userData?.photoURL ? { uri: userData.photoURL } : require('../assets/logo.png')}
          style={styles.profilePic}
        />
        <Text style={styles.userName}>
          {userData?.fullName ? userData.fullName : 'Welcome!'}
        </Text>
      </View>

      {/* Tabs */}
      <Tab.Navigator
        initialRouteName="Home"
        tabBarPosition="bottom"
        screenOptions={({ route }) => ({
          swipeEnabled: true,
          tabBarShowLabel: true,
          tabBarActiveTintColor: colors.primary.main,
          tabBarInactiveTintColor: colors.neutral.medium,
          tabBarIndicatorStyle: { backgroundColor: colors.primary.main, height: 5 },
          tabBarStyle: {
            backgroundColor: colors.neutral.white,
            borderTopColor: 'transparent',
            elevation: 1,
            height: 100,
          },
          tabBarIcon: ({ color, focused }) => {
            switch (route.name) {
              case 'Home':
                return <Ionicons name={focused ? 'home' : 'home-outline'} size={22} color={color} />;
              case 'Appointments':
                return <Ionicons name={focused ? 'calendar' : 'calendar-outline'} size={22} color={color} />;
              case 'Medication':
                return <MaterialCommunityIcons name="pill" size={22} color={color} />;
              case 'Settings':
                return <Ionicons name={focused ? 'settings' : 'settings-outline'} size={22} color={color} />;
              default:
                return null;
            }
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeComponent} />
        <Tab.Screen name="Appointments" component={AppointmentScreen} />
        <Tab.Screen name="Medication" component={MedicationScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </View>
  );
}

import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
        <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="LoginScreen" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="RegistrationScreen" component={RegistrationScreen} options={{ headerShown: false }} />
          <Stack.Screen name="ResetPasswordScreen" component={ResetPasswordScreen} options={{ headerShown: false }} />
          <Stack.Screen name="DoctorFormInfoScreen" component={DoctorFormScreen} options={{ headerShown: false }} />
          <Stack.Screen name="PharmacyFormInfoScreen" component={PharmacyFormScreen} options={{ headerShown: false }} />
          <Stack.Screen name="PatientFormInfoScreen" component={PatientFormScreen} options={{ headerShown: false }} />
          <Stack.Screen name="DashBoardScreen" component={DashboardTabs} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.neutral.white,
    borderBottomColor: colors.neutral.light,
    borderBottomWidth: 1,
    elevation: 2,
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: spacing.sm,
  },
  userName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.dark,
  },
});