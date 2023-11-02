import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.border,
    flex: 1,
  },

  logoView: {
    height: 140,
    backgroundColor: colors.blackback,
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    height: 44,
    width: 224,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.white,
    paddingVertical: 10,
  },
  details: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.gray3,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
});
