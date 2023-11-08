import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../../components/breadCrumb';
import {ConsultancyItem, PortfolioItem} from '../../listItems';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const Consultant = () => {
  return (
    <ScrollView style={{flex: 1}}>
      <View style={styles.container}>
        <View style={styles.experienceSection}>
          {[images.c1, images.c2, images.c3].map(res => (
            <PortfolioItem item={res} key={res} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default Consultant;

const styles = StyleSheet.create({
  aboutSection: {
    borderColor: '#EBF0FF',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  experienceSection: {
    // borderColor: '#EBF0FF',
    // borderWidth: 1,
    borderRadius: 10,
    marginVertical: 5,
    paddingHorizontal: 1,
  },
  educationSection: {
    borderColor: '#EBF0FF',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  container: {
    paddingHorizontal: 20,
    flex: 1,
  },
  breadCrumb: {
    paddingVertical: 0,
    paddingTop: 5,
    paddingHorizontal: 0,
  },
  desc: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    lineHeight: 20,
    marginVertical: 8,
  },
  badge: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: 'black',
  },
  badgeImage: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    borderRadius: 25,
    marginRight: 10,
  },
  position: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    color: 'black',
    marginTop: 2,
  },
  talentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 15,
  },
  report: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  reportView: {
    flexDirection: 'row',
    marginVertical: 15,
    alignItems: 'center',
  },
  reportText: {
    fontFamily: fonts.bold,
    color: colors.blue,
    fontSize: fontSize.large,
    marginStart: 3,
  },
});
