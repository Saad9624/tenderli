import React from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors} from '../../../utils';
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
const Register = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Sign in"
        mainHeading="Register an account"
        subtext="Access your account by entering your credentials."
      />
      <FlatList data={data} renderItem={renderItem} />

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
