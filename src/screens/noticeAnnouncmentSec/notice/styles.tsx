import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  notice: {
    fontFamily: fonts.extraBold,
    fontSize: 22,
    color: colors.black,
    alignSelf: 'center',
    paddingVertical: 30,
  },
  imageview: {
    height: 42,
    width: 42,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  noticetext: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.black,
    alignSelf: 'center',
    paddingVertical: 20,
  },
  detail: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.greyShade,
    alignSelf: 'center',
    lineHeight: 26,
  },
  centerView: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    position: 'absolute',
    bottom: '40%',
  },
});
