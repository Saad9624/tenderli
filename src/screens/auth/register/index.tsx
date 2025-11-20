import React, {useState} from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import {NewInput, Spacer} from '../../../common';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import styles from './styles';
import {useDispatch} from 'react-redux';
import {Loader} from '../../../components';
import {registerUser} from '../../../api/api';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {setToken, setUser} from '../../../container/counterSlice';

const Register = ({navigation}) => {
  const [info, setInfo] = useState({
    fullName: 'test account',
    email: 'test@gmail.com',
    password: '123456',
    phone: '+93232321',
    confirmPassword: '123456',
  });
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);

  const handleChange = (key: string) => (value: string) => {
    setInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  console.log("",info);
  

  const handleRegister = async () => {
    // if (info.fullName == '') return alert('Enter FullName');
    // if (info.email == '') return alert('Enter Email');
    // if (info.phone == '') return alert('Enter Contact Number');
    // if (info.password == '') return alert('Enter Password');
    // if (info.password != info.confirmPassword) return alert('Password Mismatched!');
    setLoading(true);

    await registerUser(info)
      .then(res => {
        setLoading(false);
        if (res?.data?.success) {
          dispatch(setUser(res?.data?.user));
          dispatch(setToken(res?.data?.token));
          navigation.replace('BottomNavigation');
        } else {
          alert(res?.data?.msg);
        }
      })
      .catch(err => {
        console.log(err);
      });
  };

  return (
    <SafeAreaView style={styles.pageView}>
      <KeyboardAwareScrollView>
        {isLoading && <Loader />}
        <AuthHeader
          heading="Sign in"
          mainHeading="Register an account"
          subtext="Access your account by entering your credentials."
        />
        <ScrollView>
          <NewInput
            onChangeText={handleChange('fullName')}
            header={'Full name'}
            placeHolder={'John Darry'}
          />
          <NewInput
            keyboardType="email-address"
            onChangeText={handleChange('email')}
            inputImage={images.mail}
            header={'Email Address'}
            placeHolder={'username@example.com'}
          />
          <NewInput
            keyboardType="numeric"
            onChangeText={handleChange('passwphoneord')}
            header={'Contact Number'}
            placeHolder={'+76 6383 673873'}
          />
          <NewInput
            onChangeText={handleChange('password')}
            inputImage={images.lock}
            header={'Password'}
            placeHolder={'**********'}
          />
          <NewInput
            onChangeText={handleChange('confirmPassword')}
            inputImage={images.lock}
            header={'Confirm Password'}
            placeHolder={'**********'}
          />

          <Spacer />

          <Button
            onPress={handleRegister}
            text="Register an account"
            borderColor={colors.blue}
            backgroundColor={colors.blue}
            textColor={colors.white}
          />
        </ScrollView>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Register;
