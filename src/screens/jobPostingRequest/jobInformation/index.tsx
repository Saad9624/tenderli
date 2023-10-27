import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View, Text, Image} from 'react-native';
import {images} from '../../../utils';
import {} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';
import {data} from './constant';

import {FlatList} from 'react-native';
const JobInformation = () => {
  const renderItem = ({item}) => {
    return (
      <View style={styles.review}>
        <View style={styles.column}>
          <View style={styles.rewardview}>
            <Text style={styles.number}>{item.number}</Text>
            <Image style={styles.reward} source={images.starblack} />
          </View>
          <Text style={styles.subtext}>{item.text}</Text>
        </View>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <View style={styles.row}>
          <Text style={styles.jobpostView}>
            Job in a Pharma Company is posted by Marriot James
          </Text>
          <Image style={styles.imageadviser} source={images.adviser} />
        </View>
        <BreadCrum heading="Meet the Advertiser" />
        <View style={styles.meetadviserView}>
          <Image style={styles.meetadviserimage} source={images.adviser} />
          <Text style={styles.marriot}>Marriot</Text>
          <View style={styles.rewardview}>
            <Image style={styles.reward} source={images.Reward} />
            <Text style={styles.advisertext}>Advertiser</Text>
          </View>
        </View>

        <FlatList data={data} renderItem={renderItem} numColumns={3} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default JobInformation;
