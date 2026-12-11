
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem
} from '@react-navigation/drawer';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import Test from '../screens/Test';
import TodoListScreen from '../screens/TodoListScreen';
import SalaryCalculatorScreen from '../screens/SalaryCalculatorScreen';
import TodoListScreen from '../screens/TodoListScreen';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />

      <DrawerItem
        label="Logout"
        labelStyle={{
          color: '#E53935',
          fontWeight: 'bold'
        }}
        onPress={() => props.onLogout()}
      />
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator({ onLogout }) {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent
          {...props}
          onLogout={onLogout}
        />
      )}
    >
      <Drawer.Screen name="Test" component={Test} />
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
<<<<<<< HEAD

      <Drawer.Screen
        name="Salary Calculator"
        component={SalaryCalculatorScreen}
      />

<Drawer.Screen
  name="To Do List"
  component={TodoListScreen}
/>

=======
      <Drawer.Screen name="Todolist" component={TodoListScreen} />
      <Drawer.Screen name = "Salary Calculator" component={SalaryCalculatorScreen}/>
      
>>>>>>> c00f23bb933bb579c755523bc4ab4777ca1ba967
    </Drawer.Navigator>
  );
}


