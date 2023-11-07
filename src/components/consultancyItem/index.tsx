import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import UserNameView from '../userNameView';
import SeeTranslation from '../seeTranslation';

const ConsultancyItem = ({item}) => {
  return (
    <View style={styles.itemContainer}>
      <UserNameView />
      <Image style={styles.card} source={item?.image}></Image>

      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.hiringText}>
        {'I will provide you Real state Agency service......'}
      </Text>
      <Text style={styles.role}>{'Property Advisor'}</Text>
      <View style={styles.row}>
        <Text style={styles.detail}>
          {
            'It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages.'
          }
        </Text>
      </View>
      <SeeTranslation />
      <View style={[styles.row, {alignItems: 'center', marginTop: 5}]}>
        <Text style={styles.locationText}>{item?.location}</Text>
        <View style={styles.reviewBtn}>
          <Text style={styles.reviewText}>Review</Text>
        </View>
      </View>
    </View>
  );
};

export default ConsultancyItem;
