import React from 'react';
import styles from './styles';
import {SafeAreaView, Text} from 'react-native';
import NoticeItem from '../../../components/noticeItem';

import {data} from './constant';
import {FlatList} from 'react-native';
const renderItem = ({item}) => {
  return <NoticeItem notice={item.notice} details={item.details} />;
};

const Announcment = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <Text style={styles.notice}>Notices & Announcements</Text>

      <FlatList data={data} renderItem={renderItem} />
    </SafeAreaView>
  );
};

export default Announcment;
