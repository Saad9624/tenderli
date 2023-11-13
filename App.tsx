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
  MainProfile,
  CreatCompanyPage,
  ProvidingStartScreen,
  ProvidingExperience,
  ConsultancyPrice,
  Availability,
  LocationMap,
  UploadImage,
  AddingPhoneNumber,
  EnteringCode,
  Published,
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
} from './src/screens';

const App = () => {
  useEffect(() => {
    LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
  }, []);

  return <PostPhotos 

  />;
};

export default App;
