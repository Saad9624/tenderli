import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  details: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.gray3,
    lineHeight: 22,
    textAlign: 'justify',
    paddingHorizontal: 20,
  },
  rowview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 15,
    alignItems: 'center',
  },
  policyitem: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
  },
  email: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.gray3,
    paddingVertical: 5,
  },
  edit: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
    textDecorationLine: 'underline',
  },
  column: {
    flexDirection: 'column',
  },
});
