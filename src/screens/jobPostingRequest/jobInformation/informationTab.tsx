import {FlatList, Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../../../components/breadCrumb';
import {
  Button,
  LocationComponent,
  ReviewDetail,
  SeeTranslation,
} from '../../../components';
import {colors, fonts, images} from '../../../utils';
import fontSize from '../../../utils/fontSize';
import {data} from '../reviews/constant';
import {WIDTH} from '../../../utils/contants';

const InformationTab = () => {
  const renderItem = ({item}) => {
    return (
      <View style={styles.reviewDetail}>
        <Text style={styles.detail} numberOfLines={3}>
          {item.subdetails}
        </Text>
        <View style={styles.simpleRow}>
          <Text style={styles.showMore}>Show more</Text>
          <Image style={styles.showMoreBtn} source={images.DownArrowkey} />
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image style={styles.imageView} source={images.courtney} />
          <View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.name}>{'Emma'}</Text>
              <Image style={styles.logo} source={images.tLogo} />
            </View>
            <Text style={styles.date}>{'February 2023'}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.tabContainer}>
      <BreadCrum style={{paddingHorizontal: 0}} heading={'About this Job'} />
      <Text style={styles.desc}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, It has survived not only five centuries, but also the
        leap into electronic typesetting, remaining essentially unchanged. It
        was popularised in the 1960s with the
      </Text>

      <View style={styles.rowJustified}>
        <Text style={styles.readMore}>Read More</Text>
        <SeeTranslation />
      </View>

      <View style={styles.simpleRow}>
        <Pressable style={styles.collapseBtn}>
          <Text style={styles.collapseText}>Collapse</Text>
        </Pressable>
        <Pressable style={styles.askBtn}>
          <Text style={styles.askText}>Ask a Question to Advertiser</Text>
        </Pressable>
      </View>

      <View style={styles.deadLine}>
        <Text style={styles.h1}>Tender Deadline</Text>
        <Text style={styles.h2}>01 - 05 Sep</Text>
      </View>
      <View style={styles.deadLine}>
        <Text style={styles.h1}>Country & City </Text>
        <Text style={styles.h2}>Islamabad , Pakistan</Text>
      </View>
      <LocationComponent />
      <View style={styles.row}>
        <Image style={styles.ratingstar} source={images.ratingstar} />
        <Text style={styles.ratingText}>4.94 . 17 Reviews</Text>
      </View>

      <FlatList
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        horizontal
        data={data}
        renderItem={renderItem}
      />

      <Button
        textColor={colors.blue}
        style={styles.btn}
        text="Show all 17 reviews"
      />

      <View style={styles.simpleRow}>
        <Image style={styles.language} source={images.languages} />
        <Text style={styles.translated}>
          Some info has been automatically translated{'\n'}
          <Text style={styles.originalContent}> Show Original Language</Text>
        </Text>
      </View>
    </View>
  );
};

export default InformationTab;

const styles = StyleSheet.create({
  desc: {
    lineHeight: 24,
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: '#717171',
  },
  rowJustified: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 10,
  },
  simpleRow: {
    flexDirection: 'row',
    marginVertical: 5,
    marginBottom: 20,
  },
  collapseBtn: {
    flex: 1,
    backgroundColor: colors.blue,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  collapseText: {
    fontFamily: fonts.bold,
    paddingVertical: 8,
    color: 'white',
  },
  askBtn: {
    flex: 2,
    backgroundColor: '#1C1C1C',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  tabContainer: {
    paddingHorizontal: 20,
  },
  readMore: {
    fontFamily: fonts.semiBold,
    textDecorationLine: 'underline',
    fontSize: fontSize.medium,
    color: colors.blue,
  },
  askText: {
    fontFamily: fonts.bold,
    paddingVertical: 8,
    color: 'white',
  },
  deadLine: {
    borderColor: '#DCDCDC',
    borderBottomWidth: 1,
    borderTopWidth: 1,
    paddingVertical: 15,
  },
  h1: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: 'black',
  },
  h2: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    color: '#717171',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  ratingstar: {
    height: 17,
    width: 17,
    resizeMode: 'contain',
  },
  ratingText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.black,
    paddingLeft: 10,
  },
  reviewDetail: {
    width: WIDTH * 0.6,
    borderColor: '#DCDCDC',
    borderWidth: 1,
    borderRadius: 20,
    padding: 10,
    marginRight: 15,
  },
  imageView: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    borderRadius: 25,
    marginRight: 10,
  },
  showMore: {
    fontFamily: fonts.semiBold,
    color: 'black',
    textDecorationLine: 'underline',
    fontSize: fontSize.small,
  },
  showMoreBtn: {
    transform: [{rotate: '270deg'}],
    width: 10,
    height: 10,
    resizeMode: 'contain',
    marginTop: 6,
    marginStart: 5,
  },
  name: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
  date: {
    color: '#828282',
    fontFamily: fonts.medium,
    fontSize: fontSize.mini,
    marginTop: 3,
  },
  detail: {
    marginVertical: 5,
    color: '#717171',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    lineHeight: 24,
  },
  logo: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  btn: {
    width: '100%',
    marginVertical: 30,
    borderColor: colors.blue,
  },
  language: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginTop: 7,
    marginRight: 10,
    tintColor: 'black',
  },
  translated: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    color: 'black',
    lineHeight: 24,
  },
  originalContent: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
    color: 'black',
    textDecorationLine: 'underline',
  },
});
