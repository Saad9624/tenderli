import React from 'react';
import {View, Text, Image, StyleSheet, FlatList} from 'react-native';
import {colors, fonts, images} from '../../utils';
import BreadCrum from '../breadCrumb';
import fontSize from '../../utils/fontSize';
import {BreadCrumb} from '..';

export const data = [
  {
    number: '17',
    text: 'Reviews',
  },
  {
    number: '4.94',
    text: 'Rating',
    image: images.starblack,
  },
  {
    number: '8',
    text: 'Years Job',
  },
];

const AdvistorSection = ({}) => {
  const renderItem = ({item, index}) => {
    return (
      <View style={[styles.column, {borderRightWidth: index == 2 ? 0 : 1}]}>
        <View style={styles.rewardview}>
          <Text style={styles.number}>{item.number}</Text>
          {index == 1 && (
            <Image style={styles.reward} source={images.starblack} />
          )}
        </View>
        <Text style={styles.subtext}>{item.text}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <BreadCrumb heading="Meet the Advertiser" />
      <View style={styles.meetadviserView}>
        <Image style={styles.meetadviserimage} source={images.adviser} />
        <Text style={styles.marriot}>Marriot</Text>
        <View style={styles.rewardview}>
          <Image style={styles.reward} source={images.Reward} />
          <Text style={styles.advisertext}>Advertiser</Text>
        </View>
      </View>
      <FlatList
        nestedScrollEnabled
        style={{marginTop: 30, alignSelf: 'center'}}
        data={data}
        renderItem={renderItem}
        numColumns={3}
      />
    </View>
  );
};

export default AdvistorSection;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    borderBottomColor: colors.borderGray,
    borderBottomWidth: 1,
    borderTopColor: colors.borderGray,
    borderTopWidth: 1,
    paddingVertical: 20,
  },
  jobpostView: {
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: colors.black,
    width: '75%',
  },
  imageadviser: {
    height: 39,
    width: 39,
    resizeMode: 'contain',
  },
  meetadviserView: {
    alignSelf: 'center',
    flexDirection: 'column',
    alignItems: 'center',
  },
  meetadviserimage: {
    height: 83,
    width: 83,
    resizeMode: 'contain',
    marginTop: 10,
  },
  marriot: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.black,
    marginTop: 5,
  },
  advisertext: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.black,
    paddingLeft: 5,
  },
  rewardview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  reward: {
    height: 13,
    width: 13,
    resizeMode: 'contain',
  },
  number: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.black,
  },
  subtext: {
    fontFamily: fonts.regular,
    fontSize: fontSize.mini,
    color: colors.black,
  },
  review: {
    // paddingHorizontal: 10,
  },
  column: {
    borderRightColor: colors.borderGray,
    borderRightWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    // backgroundColor: 'red',
  },
  jobPoster: {
    color: colors.blue,
    fontFamily: fonts.semiBold,
  },
  container: {
    paddingBottom: 30,
  },
});
