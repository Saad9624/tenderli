import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View, Image, Text} from 'react-native';
import {images} from '../../../utils';
import {ProfileHeader, ReviewDetail} from '../../../components';
import {FlatList} from 'react-native';
import {REviewData} from '../../../utils/contants';

const renderItem = ({item}) => {
  return (
    <ReviewDetail
      username={item.username}
      userimage={item.userimage}
      date={item.date}
      details={item.subdetails}
      image={item.image}
      translate={item.translate}
    />
  );
};

const Reviews = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader showClose />
      <ScrollView>
        <View style={styles.row}>
          <Image style={styles.ratingstar} source={images.ratingstar} />
          <Text style={styles.ratingText}>4.94 . 17 Reviews</Text>
        </View>
        <FlatList data={REviewData} renderItem={renderItem} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Reviews;
