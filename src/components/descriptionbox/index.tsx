import {Text, Image, TextInput, View} from 'react-native';
import React from 'react';
import styles from './styles';

const DescriptionBox = ({placeHolder, tabHeader,count}) => {
  return (
    <View>
      <Text
        style={
          styles.tabHeader
        
        }>
        {tabHeader}
      </Text>

      <View style={styles.container}>
        <TextInput placeholder={placeHolder}
          style={styles.input}
        />
      </View>
      { count && <Text style={styles.countView}>0/750 </Text>}
    </View>
  );
};

export default DescriptionBox;
