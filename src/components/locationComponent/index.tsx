import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../breadCrumb';
import {fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const LocationComponent = () => {
  return (
    <View>
      <BreadCrum style={{paddingHorizontal: 0}} heading={'Job Location'} />
      <Image source={images.map} style={styles.map} />
      <Text style={styles.country}>Islamabad , Pakistan</Text>
      <Text style={styles.desc}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.{' '}
      </Text>
    </View>
  );
};

export default LocationComponent;

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: 180,
    resizeMode: 'stretch',
    borderRadius: 20,
  },
  country: {
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    marginTop: 20,
    color: 'black',
  },
  desc: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    marginTop: 5,
    color: '#717171',
    lineHeight: 20,
  },
});
