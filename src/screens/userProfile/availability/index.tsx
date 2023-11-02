import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {Input, ProfileHeader, UserProfilTab} from '../../../components';
import {colors, images} from '../../../utils';
import StepCount from '../../../components/stepCount';
import BreadCrum from '../../../components/breadCrumb';
import Tab from '../../../components/tab';

const Availability = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Providing Experience" />
      <StepCount />
      <BreadCrum heading="Availability (24 hours)" />
      <Text style={styles.details}>
        If there is a day and time you do not want to provide consultancy
        services, please select it. You can make changes later from the
        Providing Service section on your profile page.
      </Text>
      <BreadCrum heading="Select Date & Day" />
      <BreadCrum heading="Select Time" />
      <View style={styles.row}>
        <View style={styles.timetab}>
          <Text style={styles.time}>9:00 - 22:00</Text>
        </View>
        <View style={styles.rowview}>
          <Image style={styles.editimage} source={images.pencil} />
          <Text style={styles.edit}>Edit</Text>
        </View>
      </View>
      <UserProfilTab back="Back" text="Next" />
    </SafeAreaView>
  );
};

export default Availability;
