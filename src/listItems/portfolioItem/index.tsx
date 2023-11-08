import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';
import {Rating} from 'react-native-ratings';
import {SeeTranslation} from '../../components';

const PortfolioItem = ({item}) => {
  return (
    <View key={item} style={styles.itemContainer}>
      <Image style={styles.card} source={images.portfolio}></Image>
      <View style={{width: '55%'}}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.hiringText}>
          {'Project Name '}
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
            <Text style={styles.locationText}>{'Dubai, UAE'}</Text>
          </View>
          <SeeTranslation />
        </View>
      </View>
    </View>
  );
};

export default PortfolioItem;
