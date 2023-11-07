import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View} from 'react-native';
import {colors, images} from '../../../utils';
import HomePageHeader from '../../../components/searchBar';
import Tab from '../../../components/tab';
import HomeJobsPortal from '../../../components/homeJobsPortal';
import {JobRequest, JobCategories, HiringItem} from '../../../components';
import {data} from './constant';
import {FlatList} from 'react-native';
const Jobs = () => {
  const renderItem = ({item}) => {
    return (
      <HiringItem
        jobtitle={item.main}
        detail={item.sub}
        location={item.location}
        date={item.date}
        image={item.image}
      />
    );
  };
  return (
    <SafeAreaView style={styles.pageView}>
      <HomeJobsPortal />
      <JobCategories />

      <JobRequest mainText="Job Requests" subText="07 Sub-Categories" />

      <FlatList data={data} renderItem={renderItem} />
    </SafeAreaView>
  );
};

export default Jobs;
