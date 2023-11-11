import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  headingText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.black,
  },
  headLine: {
    fontFamily: fonts.bold,
    fontSize: fontSize.large,
    color: colors.blue,
    lineHeight: 30,
  },

  headingView: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  imageview: {
    height: 19,
    width: 19,
    resizeMode: 'contain',
  },
  add: {
    fontFamily: fonts.medium,
    fontSize: 12,
    resizeMode: 'contain',
    paddingLeft: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
