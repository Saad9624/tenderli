import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView} from 'react-native';
import {images} from '../../../utils';
import {
  HomePageHeader,
  JobCategories,
HiringItem,
JobRequest
} from '../../../components';

const JobsRequest = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <HomePageHeader
          mainText="Search"
          subText="People.Company.Event"
          image={images.Frame}
        />
                <JobCategories />

        <JobRequest mainText="Job Requests" subText="07 Sub-Categories" />
        <HiringItem
          main="Looking for a Graphic Designer"
          sub="Lorem Ipsum is simply dummy text of the printing and
        typesetting industry."
          location="Islamabad, Pakistan"
          date="18-23 Dec"
          image={images.marriot}
        />
        </ScrollView>
    </SafeAreaView>
  );
};

export default JobsRequest;
