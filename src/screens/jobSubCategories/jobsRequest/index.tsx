import React, {useState} from 'react';
import styles from './styles';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {images} from '../../../utils';
import {
  SearchBar,
  JobCategories,
  HiringItem,
  JobRequest,
} from '../../../components';

const JobsRequest = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <SearchBar
          mainText="Search"
          subText="People.Company.Event"
          image={images.Frame}
        />
        <JobCategories />

        <JobRequest mainText="Job Requests" subText="07 Sub-Categories" />
        <HiringItem
          jobtitle="Looking for a Graphic Designer"
          detail="Lorem Ipsum is simply dummy text of the printing and
        typesetting industry."
          location="Islamabad, Pakistan"
          date="18-23 Dec"
          showReview
          // image={images.marriot}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default JobsRequest;
