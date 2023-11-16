import React, {useEffect} from 'react';

import {View, Text, LogBox} from 'react-native';
import {
  SocialLogin,
  SignUp,
  Register,
  ForgotPassword,
  Verify,
  ResetPassword,
  HomePage,
  Jobs,
  Maps,
  JobsRequest,
  // SubCategories,
  JobLocation,
  JobsInformation,
  Reviews,
  QuestionAsking,
  TenderSecure,
  ConfirmNumber,
  OfferSent,
  MakingOffer,
  EnteringNumber,
  Post,
  PostPhotos,
  PostDetails,
  AddContacts,
  Notice,
  Announcment,

  //User  Profile
  MainProfile,
  CreatCompanyPage,
  // ProvidingStartScreen,
  // ProvidingExperience,
  // ConsultancyPrice,
  // Availability,
  // LocationMap,
  // UploadImage,
  // AddingPhoneNumber,
  // EnteringCode,
  // Published,
  BecomeMember,
  MyProfile,
  EditProfileInfo,
  NotificationSettings,
  Level,
  //service module
  ServiceLandingScreen,
  ServicePostDetail,
  ViewUserDetail,
  CompanyDetail,
  Payouts,
  PaymentMethod,
  CardDetials,
  CreditsCoupons,
  CompletePayouts,
  MyWallet,
  MyJobs,
  JobDetail,
  BidRecieve,
  Chat,
  EditJob,
  Offers,
  OfferDetail,
  CreateOffer,
  AddJobOwner,
  Progress,
  Review,
  RentalLandingScreen,
  RentalSection,
  UserServiceProvider,
  OnBoarding,
} from './src/screens';
import OfferStatus from './src/screens/myOffers/offerStatus';
import Filter from './src/screens/filter';
import Filteration from './src/screens/filter/filteration';
import ChatLandingScreen from './src/screens/chatModule';
import Notification from './src/screens/notifications';
import UserServiceProvier from './src/screens/userProfile/userServiceProvider';

const App = () => {
  useEffect(() => {
    LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
  }, []);

  return <PostDetails />;
};

export default App;
