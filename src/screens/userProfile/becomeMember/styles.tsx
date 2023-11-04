import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  offerView: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthly: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.black,
    paddingVertical: 20,
  },
  priority: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.premierGray,
    borderBottomColor: colors.premierGray,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    lineHeight: 28,
    paddingVertical: 20,
    alignSelf: 'center',
  },

  crown: {
    height: 62,
    width: 62,
    resizeMode: 'contain',
  },
  charges: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.blue,
    paddingVertical: 20,
  },
});
