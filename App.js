
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';

import LoginScreen from './screens/LoginScreen';
import DrawerNavigator from './navigation/DrawerNavigator';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <DrawerNavigator
          onLogout={() => setIsLoggedIn(false)}
        />
      ) : (
        <LoginScreen
          onLogin={() => setIsLoggedIn(true)}
        />
      )}
    </NavigationContainer>
  );
}
