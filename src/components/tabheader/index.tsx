import React from 'react';
import {View, Text, Image, TextInput} from 'react-native';
import styles from './styles';

const TabHeader = ({placeHolder, image, tabHeader}) => {
  return (
    <View>
      <Text style={styles.tabHeader}>{tabHeader}</Text>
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

export default TabHeader;
