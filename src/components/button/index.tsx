import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';

const Button = ({
  text,
  imagein,
  backgroundColor,
  borderColor,
  textColor,
  style,
}) => {
  return (
    <View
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
    </View>
  );
};

export default Button;
