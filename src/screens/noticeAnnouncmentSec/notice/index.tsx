import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, Image, View} from 'react-native';
import {images} from '../../../utils';

const Notice = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <Text style={styles.notice}>Notices & Announcements</Text>
      <View style={styles.centerView}>
      <Image style={styles.imageview} source={images.Document} />
      <Text style={styles.noticetext}>No Notices yet!</Text>
      <Text style={styles.detail}>
        You’ve got a blank slate (for now). We’ll let you know when updates
        arrives.
      </Text>
      </View>
    </SafeAreaView>
  );
};

export default Notice;
