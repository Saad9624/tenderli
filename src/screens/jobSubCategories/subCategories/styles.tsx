import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  categoryView: {
    height: 310,
    width: 340,
    borderColor: colors.subcategory,
    borderRadius: 12,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
    backgroundColor: colors.white,
    margin: 10,
  },
  chooseView: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.gray1,
  },
  helpcircle: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 340,
    borderBottomColor: colors.subcategory,
    borderBottomWidth: 1,
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  numberview: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.black,
  },
  followrow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 300,
    paddingVertical: 10,
  
  },
  followingtab: {
    height: 28,
    width: 85,
    borderRadius: 40,
    backgroundColor: colors.mixshade,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabtext: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.white,
  },
});
