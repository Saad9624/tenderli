import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';
import {Rating} from 'react-native-ratings';

const ConsultancyItem = ({item}) => {
  return (
    <View key={item} style={styles.itemContainer}>
      <Image style={styles.card} source={item}></Image>
      <View style={{width: '64%'}}>
        <Text style={styles.role}>{'Property Advisor'}</Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.hiringText}>
          {'I will provide you Real state Agency '}
        </Text>
        <View style={styles.row}>
          <Text style={styles.detail}>
            {
              'Lorem Ipsum is simply dummy text of the printing and typesetting industry. '
            }
          </Text>
        </View>
        <View style={[styles.row, {alignItems: 'center', marginTop: 5}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Rating
              type="custom"
              ratingColor={colors.black}
              ratingBackgroundColor="#D1D1D6"
              imageSize={15}
              ratingCount={1}
              showRating={false}
              style={styles.rating}
            />
            <Text style={styles.locationText}>{'5.0 (13)'}</Text>
          </View>
          <View style={styles.priceView}>
            <Text style={styles.price}>From $ 56.45</Text>
            <Text style={styles.perMonth}>/ per month</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ConsultancyItem;
