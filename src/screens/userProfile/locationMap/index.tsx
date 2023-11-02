import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {ProfileHeader, UserProfilTab} from '../../../components';
import {images} from '../../../utils';
import StepCount from '../../../components/stepCount';
import TabHeader from '../../../components/tabheader';

const LocationMap = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Providing Experience" />
      <StepCount />

      <View style={styles.row}>
        <TabHeader
          tabHeader="Country"
          placeHolder="Select"
          image={images.action}
        />
        <TabHeader
          tabHeader="City"
          placeHolder="Select"
          image={images.action}
        />
      </View>
      <View style={styles.rowView}>
        <Text style={styles.location}>Location</Text>
        <Text style={styles.curenttext}>Use current location</Text>
      </View>
      <Image style={styles.map} source={images.mapimage} />
      <UserProfilTab text="Next" />
    </SafeAreaView>
  );
};

export default LocationMap;
