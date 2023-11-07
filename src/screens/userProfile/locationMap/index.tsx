import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {ProfileHeader, UserBottomTab,LocationTabBar} from '../../../components';
import {colors, images} from '../../../utils';
import StepCount from '../../../components/stepCount';

const LocationMap = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Providing Experience" />
      <StepCount />

      <View style={styles.row}>
        <LocationTabBar
          tabHeader="Country"
          placeHolder="Select"
          image={images.action}
        />
        <LocationTabBar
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
      <UserBottomTab text="Next" backgroundcolor={colors.black} />
    </SafeAreaView>
  );
};

export default LocationMap;
