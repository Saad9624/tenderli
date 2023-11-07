import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, Image, View} from 'react-native';
import {Line, ProfileHeader} from '../../../components';
import {images} from '../../../utils';

import {data, earnings} from './constant';
import {FlatList} from 'react-native';

const renderItem = ({item}) => {
  return (
    <View style={styles.orderview}>
      <View style={styles.rowview}>
        <Text style={styles.order}>{item.orders}</Text>
        <Text style={styles.number}>{item.marks}</Text>
      </View>
      <Text style={styles.details}>{item.detail}</Text>
    </View>
  );
};
const Level = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Reach your Next Level" />
      <Text style={styles.levelText}>Level 1</Text>

      <View style={styles.row}>
        <Image style={styles.flag} source={images.flag} />

        <View style={styles.levelView}>
          <View style={styles.level}></View>
        </View>
        <Image style={styles.badge} source={images.badge} />
      </View>
      <Line />
      <FlatList data={data} renderItem={renderItem} />
      <Line />
      <FlatList data={earnings} renderItem={renderItem} />
      <Line />
    </SafeAreaView>
  );
};

export default Level;
