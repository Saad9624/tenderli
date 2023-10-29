import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const HiringItem = ({image, jobtitle, detail, location, date}) => {
  return (
    <View>
      <Image style={styles.card} source={image}></Image>
      <Text style={styles.hiringText}>{jobtitle}</Text>
      <View style={styles.row}>
        <Text style={styles.detail}>{detail}</Text>
        <Image style={styles.language} source={images.languages}/>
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
