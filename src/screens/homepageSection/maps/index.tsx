import React from 'react';
import styles from './styles';
import {SafeAreaView, ImageBackground, ScrollView} from 'react-native';
import {images} from '../../../utils';
import {
  HomePageHeader,
  HomeJobsPortal,
  HiringTab,
  ActiveJobTab,
} from '../../../components';

const Maps = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <HomePageHeader
          mainText="Search"
          subText="People.Company.Event"
          image={images.Frame}
        />
        <HomeJobsPortal />
        <ImageBackground style={styles.mapView} source={images.bgMap}>
          <HiringTab text="We’re hiring Accountant" />
        </ImageBackground>
        <ActiveJobTab />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Maps;
