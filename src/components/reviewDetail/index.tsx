import {Text, Image, View} from 'react-native';
import React from 'react';
import styles from './styles';
import { images} from '../../utils';

const ReviewDetail = ({item}) => {
  return (
    <View>
      <View style={styles.row}>
        <Image style={styles.imageView} source={item.image} />
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      </View>

      <Text style={styles.detail}>
        {item.detail}
      </Text>
      <View style={styles.langview}>
        <Image style={styles.languageimage} source={images.languages} />
        <Text style={styles.translation}>See Translation</Text>
      </View>
    </View>
  );
};

export default ReviewDetail;
