import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';
import {Rating} from 'react-native-ratings';

const ConsultancyItem = ({item,title,description,price,ratePerHour,image,phone}) => {
  
  return (
    <View key={item} style={styles.itemContainer}>
      <Image style={styles.card} source={{uri:image}}></Image>
      <View style={{width: '60%'}}>
        <Text style={styles.role}>{item?.serviceType.split('')}</Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.hiringText}>
          {title}
        </Text>
        <View style={styles.row}>
          <Text style={styles.detail}>
            {description}
          </Text>
        </View>
        <View style={[styles.row, {alignItems: 'center', marginTop: 5}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            {/* <Rating
              type="custom"
              ratingColor={colors.black}
              ratingBackgroundColor="#D1D1D6"
              imageSize={15}
              ratingCount={1}
              showRating={false}
              style={styles.rating}
            /> */}
           <Text style={styles.price}>From $ {price}</Text>
          </View>
      
          <View style={styles.priceView}>
            <Text style={styles.price}>$ {ratePerHour}</Text>
            <Text style={styles.perMonth}>/ per hour</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ConsultancyItem;
