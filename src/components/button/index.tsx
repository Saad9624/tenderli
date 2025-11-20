import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {useNavigation} from '@react-navigation/native';

const Button = ({
  text,
  imagein,
  backgroundColor,
  borderColor,
  textColor,
  style,
  route,
  onPress,
}) => {
  const navigation = useNavigation();
  const handleOnPress = () => (route ? navigation.navigate(route) : onPress&&onPress());
  return (
    <Pressable
      onPress={handleOnPress}
      style={[
        styles.buttonView,
        {
          backgroundColor: backgroundColor,
          borderColor: borderColor,
        },
        style,
      ]}>
      {imagein && <Image style={styles.imageView} source={imagein} />}
      <Text
        style={[
          styles.text,
          {
            color: textColor,
          },
        ]}>
        {text}
      </Text>
    </Pressable>
  );
};

export default Button;
