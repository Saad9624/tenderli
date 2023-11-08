import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, TextInput} from 'react-native';
import {ProfileHeader, UserBottomTab} from '../../../components';
import StepCount from '../../../components/stepCount';
import { colors } from '../../../utils';

const EnteringCode = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Providing Experience" />
      <StepCount />
      <Text style={styles.enter}>
        Enter the code we sent over SMS to your this number 0123 4567 .
      </Text>
      <View style={styles.codebox}>
        <TextInput placeholder="4" style={styles.input} />
        <TextInput placeholder="8" style={styles.input} />
        <TextInput placeholder="2" style={styles.input} />
        <TextInput placeholder="-" style={styles.input} />
      </View>
      <View style={styles.row}>
        <Text style={styles.dontsend}>Didn’t get an SMS? </Text>
        <Text style={styles.send}>Send again</Text>
      </View>

      <UserBottomTab backgroundcolor={colors.blue} text="Publish" />
    </SafeAreaView>
  );
};

export default EnteringCode;
