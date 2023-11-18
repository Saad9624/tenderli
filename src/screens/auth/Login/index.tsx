import React from 'react';
import {Pressable, SafeAreaView, Text} from 'react-native';
import {NewInput} from '../../../common';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import styles from './styles';

const Login = ({navigation}) => {
  const onForgot = () => navigation.navigate('ForgotPassword');
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        route="Register"
        heading="Sign up"
        mainHeading="Continue to Login"
        subtext="Access your account by entering your credentials."
      />
      <NewInput
        inputImage={images.mail}
        placeHolder={'username@example.com'}
        header={'Email Address'}
      />
      <NewInput
        inputImage={images.lock}
        placeHolder={'must be 8 digits'}
        header={'Password'}
      />

      <Pressable onPress={onForgot} style={styles.forgetView}>
        <Text style={styles.forgettext}>Forgot Password?</Text>
      </Pressable>

      <Button
        route={'BottomNavigation'}
        text="Login to Continue"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default Login;
