import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import {
  colors,
  layoutStyles,
  textStyles,
  buttonStyles,
  spacing,
  utilityStyles,
} from '../screens/theme';

export default function RegistrationScreen({ navigation }) {
  const [selectedRole, setSelectedRole] = useState(null);

  const roles = [
    { key: 'Doctor', label: 'Doctor' },
    { key: 'Pharmacy', label: 'Pharmacy' },
    { key: 'Patient', label: 'Patient' },
  ];

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    switch (role) {
      case 'Doctor':
        navigation.navigate('DoctorFormScreen');
        break;
      case 'Pharmacy':
        navigation.navigate('PharmacyFormScreen');
        break;
      case 'Patient':
        navigation.navigate('PatientFormScreen');
        break;
    }
  };

  return (
    <SafeAreaView style={[layoutStyles.safeArea, utilityStyles.justifyCenter, utilityStyles.alignCenter]}>
      <View style={{ width: '85%', alignItems: 'center' }}>
        <Text style={[textStyles.h1, utilityStyles.textCenter, { marginBottom: spacing.lg }]}>
          Select Your Role
        </Text>

        {roles.map(role => (
          <TouchableOpacity
            key={role.key}
            style={[
              buttonStyles.base,
              {
                backgroundColor: selectedRole === role.key ? colors.primary.main : colors.neutral.white,
                borderWidth: 1,
                borderColor: colors.primary.main,
                marginBottom: spacing.md,
                width: '100%',
              },
            ]}
            onPress={() => handleRoleSelect(role.key)}
          >
            <Text
              style={{
                color: selectedRole === role.key ? colors.neutral.white : colors.primary.main,
                textAlign: 'center',
                fontWeight: 'bold',
              }}
            >
              {role.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}
