import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  card: {
    height: 320,
    width: 340,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 20,
  },
  hiringText: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.darkgrey,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  detail: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.lightgrey,
    paddingTop: 10,
  },
  locationText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.blue,
    textDecorationLine: 'underline',
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.lightBlack,
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  language: {
    height: 14,
    width: 14,
    resizeMode: 'contain',
  },
  translation: {
    fontFamily: fonts.extraLight,
    fontSize: 8,
    color: colors.gray,
  },
});
