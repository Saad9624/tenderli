import {View, Text, Image} from 'react-native';
import React from 'react';
import styles from './styles';
import {fonts, images} from '../../../utils';
import fontSize from '../../../utils/fontSize';

const SucessScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -100,
      }}>
      <Image
        source={images.successLogo}
        style={{
          width: '40%',
          resizeMode: 'contain',
          height: 150,
        }}
      />
      <Text
        style={{
          fontFamily: fonts.extraBold,
          fontSize: fontSize.xlarge,
          textAlign: 'center',
          marginTop: 20,
          lineHeight: 30,
        }}>
        Your rental car{'\n'}information has reached us.
      </Text>
      <Text
        style={{
          color: '#333333',
          lineHeight: 20,
          textAlign: 'center',
          paddingHorizontal: 60,
          marginTop: 10,
        }}>
        After it is reviewed, we will publish it as soon as possible and inform
        you.Thank you for joining our community with your product.
      </Text>
    </View>
  );
};

export default SucessScreen;
