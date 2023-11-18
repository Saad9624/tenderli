import React from 'react';
import styles from './styles';
import {View, Text, SafeAreaView} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';

const SocialLogin = ({navigation}) => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        route="Login"
        heading="Sign in"
        mainHeading="Join Tenderely"
        subtext="Create an account and discover thousands of jobs opportunities in every field, experience house rental , vehicle equipment services and much more unique and exciting features at one platform."
      />

      <Button
        imagein={images.apple}
        text="Sign up with Apple"
        borderColor={colors.black}
        textColor={colors.black}
      />

      <Button
        imagein={images.facebook}
        text="Connect with Facebook"
        backgroundColor={colors.lightblue}
        borderColor={colors.lightblue}
        textColor={colors.white}
      />

      <Button
        imagein={images.google}
        text="Connect with Google"
        borderColor={colors.blue}
        textColor={colors.blue}
      />

      <Button
        imagein={images.email}
        text="Sign up with Email"
        backgroundColor={colors.blue}
        borderColor={colors.blue}
        textColor={colors.white}
      />

      <View style={styles.termsView}>
        <Text style={styles.agreetext}>
          By joining , you agree’s to Tenderely
        </Text>
        <Text style={styles.termstext}>Terms of service</Text>
      </View>
    </SafeAreaView>
  );
};

export default SocialLogin;
