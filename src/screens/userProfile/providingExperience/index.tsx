import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {
  DescriptionBox,
  Input,
  ProfileHeader,
  UserProfilTab,
} from '../../../components';
import {images} from '../../../utils';
import StepCount from '../../../components/stepCount';

const ProvidingExperience = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Providing Experience" />
      <StepCount />
      <View style={styles.layoutview}>
        <View style={styles.layout}>
          <Image style={styles.layoutimage} source={images.layout} />
        </View>
        <Text style={styles.add}>Add image or video</Text>
      </View>
      <Input tabHeader="Service Title" placeHolder="Add your service title " />

      <Input
        tabHeader="Service Category"
        placeHolder="Select service category"
      />
      <DescriptionBox tabHeader="Description" placeHolder="Add description" />
      <Text style={styles.count}>0/750 </Text>
      <UserProfilTab text="Next" />
    </SafeAreaView>
  );
};

export default ProvidingExperience;
