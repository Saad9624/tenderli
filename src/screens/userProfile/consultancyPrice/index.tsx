import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View} from 'react-native';
import {Input, ProfileHeader, UserProfilTab} from '../../../components';
import {images} from '../../../utils';
import StepCount from '../../../components/stepCount';

const ConsultancyPrice = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Providing Experience" />
      <StepCount />

      <Input tabHeader="Service Title" placeHolder="Add your service title " />

      <Input
        tabHeader="Service Category"
        placeHolder="Select service category"
      />
      <Text style={styles.pricing}>Pricing Method</Text>
      <View style={styles.rowView}>
        <View style={styles.pointsCircle}>
          <View style={styles.dot}></View>
        </View>
        <Text style={styles.points}>Time-based Pricing</Text>
        <View style={styles.pointsCircle}>
          <View style={styles.dot}></View>
        </View>

        <Text style={styles.points}>Time-based Pricing</Text>
      </View>
      <Input tabHeader="Duration" placeHolder="Hourly" />
      <Input
        tabHeader="Set Hourly Price"
        placeHolder="$ 0.00"
        textin="Currency"
        image={images.DownArrowkey}
      />
      <UserProfilTab text="Next" />
    </SafeAreaView>
  );
};

export default ConsultancyPrice;
