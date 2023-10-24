import React from 'react';
import styles from './styles';
import {View, Text, SafeAreaView} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import Input from '../../../components/input';

const SignUp = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Sign up"
        mainHeading="Continue to Login"
        subtext="Access your account by entering your credentials."
      />

      <Input
        tabHeader="Email Address"
        placeHolder="username@example.com"
        image={images.mail}
      />
      <Input
        tabHeader="Password"
        placeHolder="must be 8 digits"
        image={images.lock}
      />
      <View style={styles.forgetView}>
        <Text style={styles.forgettext}>Forgot Password?</Text>
      </View>
      <Button
        text="Login to Continue"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default SignUp;
