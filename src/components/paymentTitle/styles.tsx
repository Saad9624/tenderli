import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  titletext: {
    fontFamily: fonts.extraBold,
    fontSize: fontSize.xlarge,
    paddingHorizontal: 20,
    color: colors.black,
    paddingVertical: 15,
  },
  detailtext: {
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    paddingHorizontal: 20,
    color: colors.gray1,
    lineHeight: 24,
  },
});
