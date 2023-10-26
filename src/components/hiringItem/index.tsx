import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const HiringItem = ({image, main, sub, location, date}) => {
  return (
    <View>
      <Image style={styles.card} source={image}></Image>
      <Text style={styles.hiringText}>{main}</Text>
      <View style={styles.row}>
        <Text style={styles.detail}>{sub}</Text>
        <Image style={styles.language} source={images.languages}></Image>
        <Text style={styles.translation}> See Translation</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.locationText}>{location}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
    </View>
  );
};

export default HiringItem;
