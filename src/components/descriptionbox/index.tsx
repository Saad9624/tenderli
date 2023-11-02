import {Text, Image, TextInput, View} from 'react-native';
import React from 'react';
import styles from './styles';
import {colors} from '../../utils';

const DescriptionBox = ({placeHolder, tabHeader}) => {
  return (
    <View>
      <Text
        style={[
          styles.tabHeader,
          {
            color: colors.lightBlack,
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
      </View>
    </View>
  );
};

export default DescriptionBox;
