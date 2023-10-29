import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView} from 'react-native';
import {images} from '../../../utils';
import {
  HomePageHeader,
  HomeJobsPortal,
  HiringTab,
  ActiveJobTab,
} from '../../../components';
import MapView from 'react-native-maps';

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
        <MapView
  initialRegion={{
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  }}
/>
        {/* <ImageBackground style={styles.mapView} source={images.bgMap}>
          <HiringTab text="We’re hiring Accountant" />
        </ImageBackground> */}
       
      </ScrollView>
      <ActiveJobTab />
    </SafeAreaView>
  );
};

export default Maps;
