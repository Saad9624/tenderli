import React from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import Input from '../../../components/input';
import {NewInput, Spacer} from '../../../common';

const ForgotPassword = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Back"
        mainHeading="Forgot Password"
        subtext="Enter your email to reset the password again."
      />

      <NewInput
        header="Email Address"
        placeHolder="username@example.com"
        inputImage={images.mail}
      />
      <Spacer spacing={10} />
      <Button
        route="Verify"
        text="Send"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default ForgotPassword;
