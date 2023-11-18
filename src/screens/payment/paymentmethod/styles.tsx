import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  detailtext: {
    fontFamily: fonts.medium,
    fontSize: fontSize.large,
    paddingHorizontal: 20,
    color: colors.gray1,
    lineHeight: 24,
  },
  addtab: {
    height: 50,
    width: 185,
    backgroundColor: colors.lightBlack,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 18,
  },
  tabtext: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.white,
  },
  paymentdetail: {
    width: '90%',
    borderColor: colors.box,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 15,
    alignSelf: 'center',
    marginTop: 20,
  },
  paymentsimage: {
    height: 37,
    width: 37,
    resizeMode: 'contain',
  },
  makeText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.black,
    paddingVertical: 10,
  },
  details: {
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    color: colors.lightgrey,
    lineHeight: 20,
  },
  learn: {
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    color: colors.black,
    paddingTop: 5,
    textDecorationLine: 'underline',
  },
  headLine: {
    marginHorizontal: 20,
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    color: 'black',
    lineHeight: 22,
  },
});
