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
  couponView:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingHorizontal:20
  },
  coupons:{
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    color: colors.gray1,
  },
  number:{
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    color: colors.black,
  },
  addtab: {
    height: 50,
    width: 125,
    backgroundColor: colors.lightBlack,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 18,
  },
  tabtext: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.white,
  },

})