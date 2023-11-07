import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import {HEIGHT} from '../../../utils/contants';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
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
  },
  marriot: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.black,
  },
  advisertext: {
    fontFamily: fonts.light,
    fontSize: 13,
    color: colors.black,
    paddingLeft: 5,
  },
  rewardview: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reward: {
    height: 10,
    width: 8,
    resizeMode: 'contain',
  },
  number: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.black,
  },
  subtext: {
    fontFamily: fonts.light,
    fontSize: 9,
    color: colors.black,
    paddingRight: 10,
  },
  review: {
    margin: 8,
  },
  column: {
    flexDirection: 'column',
    borderRightColor: colors.borderGray,
    borderRightWidth: 1,
  },
  jobPoster: {
    color: colors.blue,
    fontFamily: fonts.semiBold,
  },
  offerView: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopColor: '#DCDCDC',
    borderTopWidth: 1,
    paddingTop: 20,
    paddingHorizontal: 20,
    backgroundColor: 'white',
  },
  offerBtn: {
    backgroundColor: colors.black,
    fontFamily: fonts.medium,
    borderRadius: 5,
  },
  submit: {
    fontFamily: fonts.light,
    color: 'black',
    fontSize: fontSize.small,
    textDecorationLine: 'underline',
  },
  date: {
    fontFamily: fonts.semiBold,
    color: '#717171',
    fontSize: fontSize.mini,
    marginTop: 3,
  },
  offerTxt: {
    color: 'white',
    fontFamily: fonts.extraBold,
    fontSize: fontSize.medium,
    padding: 10,
    paddingHorizontal: 28,
  },
  price: {
    color: 'black',
    fontFamily: fonts.extraBold,
    fontSize: fontSize.large,
  },
  perWeek: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
  },
});
