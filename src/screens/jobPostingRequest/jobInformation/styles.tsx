import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomColor: colors.borderGray,
    borderBottomWidth: 1,
    borderTopColor: colors.borderGray,
    borderTopWidth: 1,
    paddingTop: 20,
  },
  jobpostView: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.black,
    width: '75%',
    paddingBottom: 20,
  },
  imageadviser: {
    height: 39,
    width: 39,
    resizeMode: 'contain',
    paddingBottom: 20,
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
});
