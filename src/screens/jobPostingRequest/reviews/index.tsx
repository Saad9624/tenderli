import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View, Image, Text} from 'react-native';
import {images} from '../../../utils';
import {ReviewDetail} from '../../../components';
import { data } from './constant';
import { FlatList } from 'react-native';
const Jobs = () => {

  const renderItem = ({item})=>{
    return(
      <ReviewDetail
      />
    )
  }
const Reviews = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <View style={styles.row}>
          <Image style={styles.ratingstar} source={images.ratingstar} />
          <Text style={styles.ratingText}>4.94 . 17 Reviews</Text>
        </View>
        <FlatList
        data={data}
        renderItem={renderItem}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Reviews;
