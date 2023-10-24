import React from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import Input from '../../../components/input';

const Register = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Sign in"
        mainHeading="Register an account"
        subtext="Access your account by entering your credentials."
      />
      <Input
        tabHeader="Full name"
       
        placeHolder="John Darry"
   
      />
      <Input
        tabHeader="Email Address"
        image={images.mail}
        placeHolder="username@example.com"

      />
      <Input
        tabHeader="Contact Number"
        placeHolder="+76 6383 673873"
      />
      <Input
        tabHeader="Password"
        placeHolder="**********"
        image={images.lock}
      />
      <Input
        tabHeader="Confirm Password"
        placeHolder="**********"
        image={images.lock}
      />
            <Button
        text="Register an account"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default Register;
