import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const HiringTab = ({text}) => {
  return (
    <View style={styles.hiringView}>
      <Image style={styles.logo} source={images.tLogo}></Image>
      <View style={{flexDirection:'column'}}>
      <Text style={styles.hiringText}>{text}</Text>
      <Text style={styles.description}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </Text>
      </View>
    </View>
  );
};

export default HiringTab;
