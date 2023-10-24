import {Text, Image, TextInput, View} from 'react-native';
import React from 'react';
import styles from './styles';
import { colors } from '../../utils';

const Input = ({placeHolder, tabHeader, image}) => {
  return (
    <View>
      <Text
        style={[
          styles.tabHeader,
          {
            color:colors.lightBlack,
          },
        ]}>
        {tabHeader}
      </Text>
      <View style={styles.container}>
        <TextInput
          placeholderTextColor={''}
          placeholder={placeHolder}
          style={styles.input}
        />

        {image && <Image style={styles.imageView} source={image}></Image>}
      </View>
    </View>
  );
};

export default Input;
