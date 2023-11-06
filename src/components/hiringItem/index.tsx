import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const HiringItem = ({image, jobtitle, detail, location, date, showReview}) => {
  return (
    <View style={styles.itemContainer}>
      <Image style={styles.card} source={image}></Image>
      <Text style={styles.hiringText}>{jobtitle}</Text>
      <View style={styles.row}>
        <Text style={styles.detail}>{detail}</Text>
        <View style={{flex: 1.5, flexDirection: 'row'}}>
          <Image style={styles.language} source={images.languages} />
          <Text style={styles.translation}> See Translation</Text>
        </View>
      </View>
      <View style={[styles.row, {alignItems: 'center', marginTop: 5}]}>
        <Text style={styles.locationText}>{location}</Text>
        {showReview ? (
          <View style={styles.reviewBtn}>
            <Text style={styles.reviewText}>Review</Text>
          </View>
        ) : (
          <Text style={styles.date}>{date}</Text>
        )}
      </View>
    </View>
  );
};

export default HiringItem;
