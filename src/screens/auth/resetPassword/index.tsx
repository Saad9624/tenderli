import React from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import Input from '../../../components/input';

const ResetPassword = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Back"
        mainHeading="Reset Password"
        subtext="Enter your new password to reset it to access your account."
      />
      <Input tabHeader="New Password" placeHolder="**********"
      image={images.lock} />
 <Input tabHeader="Confirm Password" placeHolder="**********"
      image={images.lock} />


      <Button
        text="Reset Password"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default ResetPassword;
