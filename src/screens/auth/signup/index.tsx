import React from 'react';
import styles from './styles';
import {View, Text, SafeAreaView} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import Input from '../../../components/input';
import {data} from './constant';
import {FlatList} from 'react-native';
const renderItem = ({item}) => {
  return (
    <Input
      tabHeader={item.tabheader}
      placeHolder={item.tabinput}
      headrefontsize={14}
      borderheight={52}
      borderColor={colors.borderGray}
      textcolor={colors.gray}
      textfontsize={13}
      image={item.image}
      imageHeight={18}
      imageWidth={18}
    />
  );
};
const SignUp = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Sign up"
        mainHeading="Continue to Login"
        subtext="Access your account by entering your credentials."
      />
      <FlatList data={data} renderItem={renderItem} />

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
