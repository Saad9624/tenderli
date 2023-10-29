import {Text, Image, View} from 'react-native';
import React from 'react';
import styles from './styles';
import { images} from '../../utils';

const ReviewDetail = ({image,details,username,date,userimage,translate}) => {
  return (
    <View>
      <View style={styles.row}>
        <Image style={styles.imageView} source={userimage} />
        <View>
          <Text style={styles.name}>{username}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      <Text style={styles.detail}>
        {details}
      </Text>
      <View style={styles.langview}>
        <Image style={styles.languageimage} source={image} />
        <Text style={styles.translation}>{translate}</Text>
      </View>
    </View>
  );
};

export default ReviewDetail;
