import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View} from 'react-native';
import {colors} from '../../../utils';
import {Button, ProfileHeader} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';

const QuestionAsking = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader showClose />
      <ScrollView>
        <BreadCrum heading="Ask a Question to Advertiser" />
        <View style={styles.messagebox}></View>
        <Button
          text="Send the Advertiser"
          backgroundColor={colors.blue}
          borderColor={colors.blue}
          textColor={colors.white}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default QuestionAsking;
