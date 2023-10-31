import {Text, Image, View} from 'react-native';
import React from 'react';
import styles from './styles';
import { images } from '../../utils';


const NoticeItem = ({details,notice }) => {
  return (
    <View style={{flex:1}}>
    <View style={styles.row}>
        <Image style={styles.userimage} source={images.tLogo} />
        <View style={styles.column}>
            <Text style={styles.username}>{notice}</Text>
         
          <Text style={styles.detail}>{details}</Text>
        </View>

      <Text style={styles.time}>12:33 pm</Text>
    </View>
    </View>
    );
};

export default NoticeItem;