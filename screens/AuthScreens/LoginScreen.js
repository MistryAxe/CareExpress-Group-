import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import {
  colors,
  layoutStyles,
  textStyles,
  buttonStyles,
  utilityStyles,
  spacing,
} from '../screens/theme';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      // navigation will update automatically based on auth state
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={layoutStyles.safeArea}>
      <KeyboardAvoidingView
        style={[layoutStyles.container, utilityStyles.justifyCenter, utilityStyles.alignCenter]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{ width: '85%' }}>
          <Text style={[textStyles.h1, utilityStyles.textCenter, { marginBottom: spacing.lg }]}>
            Login
          </Text>

          <TextInput
            placeholder="Email"
            style={textStyles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            placeholder="Password"
            style={[textStyles.input, { marginBottom: spacing.md }]}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={handleLogin}
            style={[buttonStyles.base, buttonStyles.primary]}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.neutral.white} />
            ) : (
              <Text style={buttonStyles.primaryText}>Login</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('ResetPasswordScreen')}
            style={[utilityStyles.mt4]}
          >
            <Text style={textStyles.link}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('RegistrationScreen')}
            style={[utilityStyles.mt4]}
          >
            <Text style={textStyles.link}>Don't have an account? Register</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
