import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },

  logoView: {
    height: 140,
    width: '100%',
    backgroundColor: colors.blackback,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    height: 44,
    width: 220,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.white,
    marginTop: 10,
  },
  details: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.gray3,
    lineHeight: 20,
  },
  title: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.black,
    marginBottom: 10,
  },
  textView: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backView: {
    height: 300,
    width: '100%',
    backgroundColor: colors.blue,
  },
  screen: {
    height: 300,
    width: 350,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 10,
  },
});
