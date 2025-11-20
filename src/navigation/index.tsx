import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  AddJobOwner,
  BecomeMember,
  BidRecieve,
  CardDetials,
  Chat,
  CompletePayouts,
  CreatCompanyPage,
  CreateOffer,
  CreditsCoupons,
  EditJob,
  EditProfileInfo,
  ForgotPassword,
  JobDetail,
  JobsInformation,
  Login,
  MakingOffer,
  Maps,
  MyJobs,
  MyProfile,
  MyWallet,
  NotificationSettings,
  OfferDetail,
  Offers,
  OnBoarding,
  PaymentMethod,
  Payouts,
  Progress,
  QuestionAsking,
  Register,
  ResetPassword,
  Review,
  Reviews,
  SocialLogin,
  Splash,
  UserServiceProvider,
  Verify,
  Notifications,
  Level,
  EnteringNumber,
  EnteringCode,
  OfferSent,
  ViewUserDetail,
  CompanyDetail,
  PostDetails,
  ServicePostDetail,
  RentalSection,
  MyRentals,
  MyServicesListing,
} from '../screens';
const Stack = createNativeStackNavigator();
import BottomNavigation from './bottomNavigation';
import ProvidingStartScreen from '../screens/rentalModule/rentalLandingScreen';
import {navigationRef} from './navigationService';
import OfferStatus from '../screens/myOffers/offerStatus';
import Filter from '../screens/filter';
import Filteration from '../screens/filter/filteration';
import ChatLandingScreen from '../screens/chatModule';
function App() {
  return (
    <NavigationContainer ref={navigationRef}>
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
        <Stack.Screen name="CreatCompanyPage" component={CreatCompanyPage} />
        <Stack.Screen name="RentalSection" component={RentalSection} />
        <Stack.Screen name="MyRentals" component={MyRentals} />
        <Stack.Screen name="MyServicesListing" component={MyServicesListing} />
        <Stack.Screen
          name="UserServiceProvider"
          component={UserServiceProvider}
        />
        <Stack.Screen
          name="ProvidingStartScreen"
          component={ProvidingStartScreen}
        />
        <Stack.Screen name="BecomeMember" component={BecomeMember} />
        <Stack.Screen name="MyProfile" component={MyProfile} />
        <Stack.Screen name="EditProfileInfo" component={EditProfileInfo} />
        {/* My Job POSTING */}
        <Stack.Screen name="MyJobs" component={MyJobs} />
        <Stack.Screen name="JobDetail" component={JobDetail} />
        <Stack.Screen name="BidRecieve" component={BidRecieve} />
        <Stack.Screen name="EditJob" component={EditJob} />
        {/* Offer Screen */}

        <Stack.Screen name="Offers" component={Offers} />
        <Stack.Screen name="OfferDetail" component={OfferDetail} />

        {/* CREATE MILESTONE OR PROJECT */}
        <Stack.Screen name="CreateOffer" component={CreateOffer} />
        <Stack.Screen name="OfferStatus" component={OfferStatus} />
        <Stack.Screen name="Progress" component={Progress} />

        {/* PAYMENT SCREEN */}

        <Stack.Screen name="Payouts" component={Payouts} />
        <Stack.Screen name="PaymentMethod" component={PaymentMethod} />
        <Stack.Screen name="CreditsCoupons" component={CreditsCoupons} />
        <Stack.Screen name="wallet" component={MyWallet} />
        <Stack.Screen
          name="NotificationSettings"
          component={NotificationSettings}
        />
        <Stack.Screen name="Notifications" component={Notifications} />
        <Stack.Screen name="Level" component={Level} />
        <Stack.Screen name="OfferSent" component={OfferSent} />
        <Stack.Screen name="ViewUserDetail" component={ViewUserDetail} />
        <Stack.Screen name="CompanyDetail" component={CompanyDetail} />
        <Stack.Screen name="PostDetails" component={PostDetails} />
        <Stack.Screen name="Filter" component={Filter} />
        <Stack.Screen name="MainChat" component={ChatLandingScreen} />

        <Stack.Group
          screenOptions={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}>
          <Stack.Screen name="Reviews" component={Reviews} />
          <Stack.Screen
            name="ServicePostDetail"
            component={ServicePostDetail}
          />
          <Stack.Screen name="QuestionAsking" component={QuestionAsking} />
          <Stack.Screen name="MakingOffer" component={MakingOffer} />
          <Stack.Screen name="Chat" component={Chat} />
          <Stack.Screen name="AddJobOwner" component={AddJobOwner} />
          <Stack.Screen name="CardDetials" component={CardDetials} />
          <Stack.Screen name="TransactionHistory" component={CompletePayouts} />
          <Stack.Screen name="EnteringNumber" component={EnteringNumber} />
          <Stack.Screen name="EnteringCode" component={EnteringCode} />
          <Stack.Screen name="Filteration" component={Filteration} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
