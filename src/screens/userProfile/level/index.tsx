import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, Image, View} from 'react-native';
import {ProfileHeader} from '../../../components';
import {images} from '../../../utils';

import {data} from './constant';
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
      <ProfileHeader mainheading="Reach your Next Level" />
      <View style={styles.row}>
        <View style={styles.levelView}>
          <View style={styles.level}></View>
        </View>
        <Image style={styles.flag} source={images.flag} />

        <Image style={styles.flag} source={images.badge} />
      </View>
      <FlatList data={data} renderItem={renderItem} />
    </SafeAreaView>
  );
};

export default Level;
