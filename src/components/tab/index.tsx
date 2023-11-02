import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';

const Tab = ({
  text,
  image,
  textcolor,
  backgroundcolor,
  borderColor,
  tintColor,
}) => {
  return (
    <View
      style={[
        styles.tabView,
        {
          backgroundColor: backgroundcolor,
          borderColor: borderColor,
        },
      ]}>
      <Image
        style={[styles.tabImage, {tintColor: tintColor}]}
        source={image}></Image>
      <Text
        style={[
          styles.tabtext,
          {
            color: textcolor,
          },
        ]}>
        {text}
      </Text>
    </View>
  );
};

export default Tab;
