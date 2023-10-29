import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  enternumber: {
    fontFamily: fonts.extraBold,
    fontSize: 20,
    color: colors.black,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  detail: {
    fontFamily: fonts.extraBold,
    fontSize: 13,
    color: colors.gray1,
    paddingHorizontal: 20,
    width: '80%',
    lineHeight: 17,
    paddingVertical: 10,
  },
  number: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
});
