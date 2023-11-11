import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, Image} from 'react-native';
import {ProfileHeader} from '../../../../components';
import {images} from '../../../../utils';

const Published = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      {/* <ProfileHeader mainheading="Providing Experience" /> */}
      <Image style={styles.tenderlylogo} source={images.tLogo}></Image>
      <Text style={styles.offer}>
        Your consultancy information has reached us.
      </Text>
      <Text style={styles.offersend}>
        After it is reviewed, we will publish it as soon as possible and inform
        you. Thank you for joining our community.
      </Text>
    </SafeAreaView>
  );
};

export default Published;
