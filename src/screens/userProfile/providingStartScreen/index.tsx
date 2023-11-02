import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, View, Text} from 'react-native';
import {Button, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import BreadCrum from '../../../components/breadCrumb';
const ProvidingStartScreen = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader />

      <View style={styles.logoView}>
        <Image style={styles.logo} source={images.tenderly} />
        <Text style={styles.text}>Providing an Unforgettable Experience</Text>
      </View>
      <BreadCrum heading="Lorem Ipsum Dolor Sit Amet :" />
      <Text style={styles.details}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor
        felis in dui consequat, eget auctor justo iaculis. Fusce bibendum massa
        eget arcu facilisis, vel malesuada libero .
      </Text>
      <Button
        backgroundColor={colors.blue}
        textColor={colors.white}
        text="Get Started"
        borderColor={colors.blue}
      />
    </SafeAreaView>
  );
};

export default ProvidingStartScreen;
