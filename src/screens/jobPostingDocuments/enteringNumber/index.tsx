import React from 'react';
import {Pressable, SafeAreaView, Text, TextInput, View} from 'react-native';
import {DocumentHeader} from '../../../components';
import {images} from '../../../utils';
import styles from './styles';

const EnteringNumber = ({navigation}) => {
  const handleNavigate = () => navigation.replace('OfferSent');
  return (
    <SafeAreaView style={styles.pageView}>
      <DocumentHeader
        style={{borderBottomWidth: 0}}
        image={images.arrowright}
      />
      <Text style={styles.enternumber}>Enter your phone number</Text>
      <Text style={styles.detail}>
        For notifications , reminders, and help{'\n'}logging in
      </Text>
      <Text style={styles.number}>PHONE NUMBER</Text>

      <View style={styles.numberView}>
        <Text style={styles.dialCode}>+65</Text>
        <TextInput
          maxLength={12}
          placeholderTextColor={'black'}
          style={styles.numberInput}
          placeholder="93123123"
        />
      </View>

      <Pressable onPress={handleNavigate} style={styles.nextBtn}>
        <Text style={styles.nextText}>Next</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default EnteringNumber;
