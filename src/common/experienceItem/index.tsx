import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const index = ({showLocation, showDuration}) => {
  return (
    <View style={styles.experiennceItem}>
      <Image style={styles.company} source={images.company} />
      <View>
        <Text style={styles.jobTitle}>Property Advisor </Text>
        <Text style={styles.propertyName}>Emaar Pakistan · Full-time</Text>
        {showLocation && (
          <View>
            <Text style={styles.date}>Jan 2021 - Present · 2 yrs 9 mos</Text>
            <Text style={styles.location}>Karāchi, Sindh, Pakistan</Text>
          </View>
        )}
        {showDuration && <Text style={styles.date}>2014 - 2018</Text>}
      </View>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  company: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginRight: 15,
  },
  experiennceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 20,
  },
  jobTitle: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  propertyName: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    marginTop: 2,
  },
  date: {
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    marginTop: 4,
  },
  location: {
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
  },
});
