import React, {useState} from 'react';
import {SafeAreaView} from 'react-native';
import OTPTextInput from 'react-native-otp-textinput';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors} from '../../../utils';
import styles from './styles';

const Verify = () => {
  const [userOTP, setUserOTP] = useState('');

  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Back"
        mainHeading="Verification Code"
        subtext="Enter the 4 digit code which has been sent to your email."
      />

      <OTPTextInput
        containerStyle={{
          marginHorizontal: 20,
          marginVertical: 10,
          marginBottom: 20,
        }}
        textInputStyle={{
          borderColor: colors.border,
          borderWidth: 1,
          borderBottomWidth: 1,
          borderRadius: 5,
        }}
        handleTextChange={e => {
          setUserOTP(e);
          console.log('e', e);
        }}
        offTintColor={colors.border}
        tintColor={colors.blue}
        inputCount={4}
      />

      <Button
        route="ResetPassword"
        text="Verify"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default Verify;
