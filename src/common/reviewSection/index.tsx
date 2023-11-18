import {FlatList, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {REviewData} from '../../utils/contants';
import styles from './styles';
import {colors, images} from '../../utils';
import {Button} from '../../components';

const ReviewSection = () => {
  const renderItem = ({item}) => {
    return (
      <View style={styles.reviewDetail}>
        <Text style={styles.detail} numberOfLines={3}>
          {item.subdetails}
        </Text>
        <View style={styles.simpleRow}>
          <Text style={styles.showMore}>Show more</Text>
          <Image style={styles.showMoreBtn} source={images.DownArrowkey} />
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image style={styles.imageView} source={images.courtney} />
          <View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.name}>{'Emma'}</Text>
              <Image style={styles.logo} source={images.tLogo} />
            </View>
            <Text style={styles.date}>{'February 2023'}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View>
      <View style={styles.row}>
        <Image style={styles.ratingstar} source={images.ratingstar} />
        <Text style={styles.ratingText}>4.94 . 17 Reviews</Text>
      </View>
      <FlatList
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        horizontal
        data={REviewData}
        renderItem={renderItem}
      />
      <Button
        route={'Reviews'}
        textColor={colors.blue}
        style={styles.btn}
        text="Show all 17 reviews"
      />
    </View>
  );
};

export default ReviewSection;
