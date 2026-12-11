
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (username.trim() === '' || password.trim() === '') {
      alert('Please enter your username and password.');
      return;
    }

    if (username === 'admin' && password === '123456') {
      onLogin();
    } else {
      alert('Invalid username or password.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginCard}>
        

        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>
          Login to continue to your account.
        </Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />

          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.showText}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>LOGIN</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          MyApp © 2026
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2e0505',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  loginCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 20,
    elevation: 5
  },
  logo: {
    color: '#3455A4',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 3,
    marginBottom: 25
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#263B80',
    textAlign: 'center'
  },
  subtitle: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },
  label: {
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
    marginTop: 12
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#F8FAFC'
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12
  },
  passwordInput: {
    flex: 1,
    padding: 14
  },
  showText: {
    color: '#3455A4',
    fontWeight: 'bold'
  },
  loginButton: {
    backgroundColor: '#310512',
    padding: 16,
    borderRadius: 10,
    marginTop: 30
  },
  loginButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 25,
    fontSize: 12
  }
});
