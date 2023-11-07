import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {ProfileHeader, UserBottomTab} from '../../../components';
import {colors, images} from '../../../utils';
import StepCount from '../../../components/stepCount';
import BreadCrum from '../../../components/breadCrumb';

const Availability = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Providing Experience" />
      <ScrollView>
        <StepCount />
        <BreadCrum heading="Availability (24 hours)" />
        <Text style={styles.details}>
          If there is a day and time you do not want to provide consultancy
          services, please select it. You can make changes later from the
          Providing Service section on your profile page.
        </Text>
        <BreadCrum heading="Select Date & Day" />
        <View style={styles.calenderbox}>
          <Image style={styles.calender} source={images.calender} />
        </View>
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
        <UserBottomTab back="Back" text="Next" backgroundcolor={colors.black} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Availability;
