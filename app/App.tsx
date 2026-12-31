import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import type { RootStackParamList } from './src/navigation/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { SecondScreen } from './src/screens/SecondScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '틈틈' }}
        />
        <Stack.Screen
          name="Second"
          component={SecondScreen}
          options={{ title: '두 번째 화면' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
