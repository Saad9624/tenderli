import React from 'react';
import {Image, Text, View, StyleSheet} from 'react-native';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const HeaderSection = ({data}) => {
  return (
    <View style={styles.container}>
      <View style={styles.rowJustify}>
        <Text style={styles.hiringText}>{data?.heading}</Text>
        {data?.price ? (
          <View style={styles.rowAlign}>
            <Text style={styles.price}>{data?.price}</Text>
            <Text style={styles.perMonth}>/ per month</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.row}>
        <Text style={styles.detail}>{data?.detail}</Text>
      </View>
      {data?.showTranslation ? (
        <View style={{flexDirection: 'row', marginTop: 5}}>
          <Image style={styles.language} source={images.languages} />
          <Text style={styles.translation}> See Translation</Text>
        </View>
      ) : null}
    </View>
  );
};

export default HeaderSection;

const styles = StyleSheet.create({
  hiringText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.darkgrey,
    textTransform:'capitalize'
  },
  detail: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    color: colors.lightgrey,
    flex: 5,
    marginTop: 2,
    lineHeight: 20,
  },
  locationText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.blue,
    textDecorationLine: 'underline',
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.lightBlack,
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    alignItems: 'flex-end',
  },
  language: {
    height: 12,
    width: 12,
    resizeMode: 'contain',
    marginTop: 2,
  },
  translation: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.mini,
    color: colors.gray,
    textDecorationLine: 'underline',
  },
  container: {
    marginHorizontal: 20,
    marginVertical: 10,
  },
  reviewBtn: {
    backgroundColor: '#333333',
    borderRadius: 20,
  },
  reviewText: {
    color: 'white',
    fontFamily: fonts.bold,
    fontSize: 12,
    paddingVertical: 7,
    paddingHorizontal: 15,
  },
  price: {
    fontFamily: fonts.extraBold,
    color: colors.blue,
    fontSize: fontSize.xlarge,
    alignSelf: 'flex-end',
  },
  perMonth: {
    fontFamily: fonts.semiBold,
    color: '#717171',
    fontSize: fontSize.mini,
    paddingLeft: 5,
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowJustify: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingTop: 10,
  },
});
