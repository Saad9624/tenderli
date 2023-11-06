import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {colors, fonts} from '../../utils';

const Tab = ({
  text,
  image,
  textcolor,
  backgroundcolor,
  borderColor,
  tintColor,
  onPress,
}) => {
  return (
    <Pressable
      onPress={onPress}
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
            fontFamily:
              textcolor == colors.white ? fonts.semiBold : fonts.regular,
          },
        ]}>
        {text}
      </Text>
    </Pressable>
  );
};

export default Tab;
