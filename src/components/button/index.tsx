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
}) => {
  const navigation = useNavigation();
  const handleOnPress = () => navigation.navigate(route);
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
