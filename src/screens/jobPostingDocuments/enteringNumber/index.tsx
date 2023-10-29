import React from 'react';
import styles from './styles';
import {SafeAreaView, Text} from 'react-native';
import {images} from '../../../utils';
import {DocumentHeader} from '../../../components';

const EnteringNumber = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <DocumentHeader image={images.arrowright} />
      <Text style={styles.enternumber}>Enter your phone number</Text>
      <Text style={styles.detail}>
        For notifications , reminders, and help logging in
      </Text>
      <Text style={styles.number}>PHONE NUMBER</Text>
    </SafeAreaView>
  );
};

export default EnteringNumber;
