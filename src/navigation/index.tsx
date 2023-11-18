import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  ForgotPassword,
  JobsInformation,
  Login,
  MakingOffer,
  Maps,
  OnBoarding,
  QuestionAsking,
  Register,
  ResetPassword,
  Review,
  Reviews,
  SocialLogin,
  Splash,
  Verify,
} from '../screens';
const Stack = createNativeStackNavigator();
import BottomNavigation from './bottomNavigation';
function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Splash">
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="OnBoarding" component={OnBoarding} />
        <Stack.Screen name="SocialLogin" component={SocialLogin} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="Verify" component={Verify} />
        <Stack.Screen name="ResetPassword" component={ResetPassword} />
        <Stack.Screen name="BottomNavigation" component={BottomNavigation} />
        <Stack.Screen name="Maps" component={Maps} />
        <Stack.Screen name="JobsDetail" component={JobsInformation} />

        <Stack.Group
          screenOptions={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}>
          <Stack.Screen name="Reviews" component={Reviews} />
          <Stack.Screen name="QuestionAsking" component={QuestionAsking} />
          <Stack.Screen name="MakingOffer" component={MakingOffer} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
