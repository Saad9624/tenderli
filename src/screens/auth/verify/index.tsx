import React from 'react';
import styles from './styles';
import {SafeAreaView, View, Text} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors} from '../../../utils';
import {FlatList} from 'react-native';

const codes = [{number: '5'}, {number: '2'}, {number: '6'}, {number: '1'}];
const renderItem = ({item}) => {
  return (
    <View style={styles.code}>  
        <View style={styles.codeView}>
      <Text>{item.number}</Text>
    </View>
    </View>

  );
};
const Verify = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <AuthHeader
        heading="Back"
        mainHeading="Verification Code"
        subtext="Enter the 4 digit code which has been sent to your email."
      />
      <FlatList renderItem={renderItem} data={codes} numColumns={4} />

      <Button
        text="Verify"
        borderColor={colors.blue}
        backgroundColor={colors.blue}
        textColor={colors.white}
      />
    </SafeAreaView>
  );
};

export default Verify;
