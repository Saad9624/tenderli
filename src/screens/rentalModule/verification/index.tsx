import {View, Text, TextInput, Pressable} from 'react-native';
import React from 'react';
import styles from './styles';

const VerificationSystem = () => {
  return (
    <View>
      <Text style={styles.enternumber}>
        Verification - {'\n'}your Phone Number
      </Text>

      <Text style={styles.number}>Enter your phone number</Text>

      <View style={styles.numberView}>
        <Text style={styles.dialCode}>+65</Text>
        <TextInput
          maxLength={12}
          placeholderTextColor={'black'}
          style={styles.numberInput}
          placeholder="93123123"
        />
      </View>
    </View>
  );
};

export default VerificationSystem;
