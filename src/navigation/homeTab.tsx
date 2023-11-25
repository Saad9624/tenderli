import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();
import {navigationRef} from './navigationService';
import Filter from '../screens/filter';
import Filteration from '../screens/filter/filteration';
import {HomePage} from '../screens';
function HomeTab() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="BottomNavigation">
      <Stack.Screen name="HomePage" component={HomePage} />
      <Stack.Screen name="Filter" component={Filter} />

      <Stack.Group
        screenOptions={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}>
        <Stack.Screen name="Filteration" component={Filteration} />
      </Stack.Group>
    </Stack.Navigator>
  );
}

export default HomeTab;
