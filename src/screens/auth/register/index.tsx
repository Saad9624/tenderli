import React from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import {NewInput, Spacer} from '../../../common';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import styles from './styles';

const Register = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Sign in"
        mainHeading="Register an account"
        subtext="Access your account by entering your credentials."
      />
      <ScrollView>
        <NewInput header={'Full name'} placeHolder={'John Darry'} />
        <NewInput
          inputImage={images.mail}
          header={'Email Address'}
          placeHolder={'username@example.com'}
        />
        <NewInput header={'Contact Number'} placeHolder={'+76 6383 673873'} />
        <NewInput
          inputImage={images.lock}
          header={'Password'}
          placeHolder={'**********'}
        />
        <NewInput
          inputImage={images.lock}
          header={'Confirm Password'}
          placeHolder={'**********'}
        />

        <Spacer />

        <Button
          text="Register an account"
          borderColor={colors.blue}
          backgroundColor={colors.blue}
          textColor={colors.white}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Register;
