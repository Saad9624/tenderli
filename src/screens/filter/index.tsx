import {
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';
import React from 'react';
import styles from './styles';
import {SearchBar} from '../../components';
import {images} from '../../utils';
import {globalContainer} from '../../utils/contants';

const Filter = () => {
  return (
    <SafeAreaView style={globalContainer}>
      <SearchBar
        mainText="Search"
        showFilter
        subText="Search for jobs, posts etc ."
        image={images.Frame}
      />
      <ScrollView style={{marginBottom: 50}}>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal
          style={styles.tabView}>
          {['Posts', 'Persons', 'Company', 'Event'].map(res => {
            return (
              <Pressable key={res} style={styles.tab}>
                <Text style={styles.tabText}>{res}</Text>
                <Image source={images.downArrow} style={styles.dropDown} />
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={styles.filterView}>
          <Text style={styles.filterText}>Job requests results </Text>
          <Image style={styles.arrow} source={images.downArrow} />
        </View>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          style={styles.jobView}
          horizontal>
          {[images.job1, images.job2, images.requst1].map(res => {
            return <JobRequestItem item={res} />;
          })}
        </ScrollView>

        <View style={styles.filterView}>
          <Text style={styles.filterText}>Rental requests results </Text>
          <Image style={styles.arrow} source={images.downArrow} />
        </View>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          style={styles.jobView}
          horizontal>
          {[images.requst1, images.request2, images.job1].map(res => {
            return <JobRequestItem item={res} />;
          })}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Filter;

const JobRequestItem = ({item}) => {
  return (
    <View style={styles.jobItem}>
      <Image style={styles.jobImage} source={item} />
      <Text numberOfLines={1} style={styles.jobRequest}>
        Looking for Flutter Deve..
      </Text>
      <Text style={styles.jobLoc}>Karachi, Pk</Text>
    </View>
  );
};
