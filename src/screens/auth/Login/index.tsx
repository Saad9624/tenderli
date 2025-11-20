import React, {useState} from 'react';
import {Pressable, SafeAreaView, Text} from 'react-native';
import {NewInput} from '../../../common';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import styles from './styles';
import {useDispatch} from 'react-redux';
import {loginApi} from '../../../api/api';
import {Loader} from '../../../components';
import {setToken, setUser} from '../../../container/counterSlice';

const Login = ({navigation}) => {
  const [info, setInfo] = useState({
    email: 'saad123@yopmail.com',
    password: 'Test@1234',
    // email: '',
    // password: '',
  });
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);

  const handleChange = (key: string) => (value: string) => {
    setInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const handleLogin = async () => {
    if (info.email == '') return alert('Enter Email');
    if (info.password == '') return alert('Enter Password');
    setLoading(true);

    await loginApi(info)
      .then(res => {
        console.log("Res",res?.data);
        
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

  const onForgot = () => navigation.navigate('ForgotPassword');
  return (
    <SafeAreaView style={styles.pageView}>
      {isLoading && <Loader />}
      <AuthHeader
        route="Register"
        heading="Sign up"
        mainHeading="Continue to Login"
        subtext="Access your account by entering your credentials."
      />
      <NewInput
        keyboardType="email-address"
        onChangeText={handleChange('email')}
        inputImage={images.mail}
        placeHolder={'username@example.com'}
        header={'Email Address'}
      />
      <NewInput
        onChangeText={handleChange('password')}
        inputImage={images.lock}
        placeHolder={'must be 8 digits'}
        header={'Password'}
      />

      <Pressable onPress={onForgot} style={styles.forgetView}>
        <Text style={styles.forgettext}>Forgot Password?</Text>
      </Pressable>

      <Button
        // route={'BottomNavigation'}
        onPress={handleLogin}
        text="Login to Continue"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default Login;
