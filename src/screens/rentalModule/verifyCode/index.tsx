import {View, Text, TextInput} from 'react-native';
import React from 'react';
import styles from './styles';

const VerifyCode = () => {
  return (
    <View>
      <Text style={styles.enternumber}>
        Verification - {'\n'}Enter 4 digit code
      </Text>
      <Text style={styles.enter}>
        Enter the code we sent over SMS to your this number 0123 4567 .
      </Text>
      <View style={styles.codebox}>
        <TextInput maxLength={1} placeholder="-" style={styles.input} />
        <TextInput maxLength={1} placeholder="-" style={styles.input} />
        <TextInput maxLength={1} placeholder="-" style={styles.input} />
        <TextInput maxLength={1} placeholder="-" style={styles.input} />
      </View>
      <View style={styles.row}>
        <Text style={styles.dontsend}>Didn’t get an SMS? </Text>
        <Text style={styles.send}>Send again</Text>
      </View>
    </View>
  );
};

export default VerifyCode;
